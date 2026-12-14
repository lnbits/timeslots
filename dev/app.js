// Views and table definitions adapted from LNCalendar, (c) 2023 LNbits.
const {call, request, followTheme} = window.timeslotsBridge
const today = () => Quasar.date.formatDate(Date.now(), 'YYYY/MM/DD')
const notify = message => Quasar.Notify.create({type: 'positive', message})
const error = e =>
  Quasar.Notify.create({
    type: 'negative',
    message: e.message || 'Request failed'
  })
const openLink = url =>
  request({action: 'navigation.open_new_tab', url}).catch(error)
function availableDaysFn(date) {
  const weekday = (new Date(date).getDay() + 6) % 7
  return (
    date >= today() &&
    this.schedule.available_days.includes(weekday) &&
    !this.unavailableDatesBlocks.some(
      b => date >= b.start_time && date <= b.end_time
    )
  )
}
const admin = {
  render: adminView,
  data: function () {
    return {
      schedules: [],
      schedulesTable: {
        columns: [
          {name: 'id', align: 'left', label: 'ID', field: 'id'},
          {name: 'name', align: 'left', label: 'Name', field: 'name'},
          {
            name: 'amount',
            align: 'right',
            label: 'Amount',
            field: 'amount',
            sortable: true,
            sort: function (a, b, rowA, rowB) {
              return rowA.amount - rowB.amount
            },
            format: (val, row) => `${val} ${row.currency}`
          },
          {
            name: 'starts',
            align: 'left',
            label: 'Starts',
            field: 'start_day',
            format: (val, row) =>
              `${this.weekdays[val].label} @ ${row.start_time}`
          },
          {
            name: 'ens',
            align: 'left',
            label: 'Ends',
            field: 'end_day',
            format: (val, row) =>
              `${this.weekdays[val].label} @ ${row.end_time}`
          }
        ],
        pagination: {
          rowsPerPage: 10
        }
      },
      appointments: [],
      appointmentsTable: {
        columns: [
          {
            name: 'id',
            align: 'left',
            label: 'ID',
            field: 'id'
          },
          {
            name: 'paid',
            align: 'left',
            label: 'Paid',
            field: 'paid'
          },
          {
            name: 'name',
            align: 'left',
            label: 'Name',
            field: 'name'
          },
          {
            name: 'date',
            align: 'left',
            label: 'Date',
            field: 'date'
          },
          {
            name: 'time',
            align: 'left',
            label: 'Time',
            field: 'time'
          }
        ],
        pagination: {
          rowsPerPage: 10
        }
      },
      weekdays: [
        {label: 'Monday', value: 0},
        {label: 'Tuesday', value: 1},
        {label: 'Wednesday', value: 2},
        {label: 'Thursday', value: 3},
        {label: 'Friday', value: 4},
        {label: 'Saturday', value: 5},
        {label: 'Sunday', value: 6}
      ],
      formDialog: {
        show: false,
        show_start_time: false,
        show_end_time: false,
        timeFormat24: true,
        data: {currency: 'sat'}
      },
      scheduleDialog: {
        show: false,
        data: {currency: 'sat'}
      },
      currencyOptions: ['sat'],
      wallets: [],
      saving: false
    }
  },
  async mounted() {
    this.formDialog.timeFormat24 =
      new Intl.DateTimeFormat([], {hour: 'numeric'}).resolvedOptions()
        .hour12 === false
    const options = await call('/options')
    this.wallets = options.wallets
    this.currencyOptions = ['sat', ...options.currencies]
    await this.refresh()
  },
  methods: {
    open: openLink,
    async refresh() {
      this.schedules = (await call('/schedule')).map(s => ({
        ...s,
        displayUrl: '/ext/timeslots/' + s.id
      }))
      this.appointments = (await call('/appointment')).map(a => {
        const [date, time] = a.start_time.split(' ')
        return {...a, date, time}
      })
    },
    resetForm() {
      this.formDialog.data = {currency: 'sat'}
    },
    async sendFormData() {
      if (this.saving) return
      this.saving = true
      try {
        const data = this.formDialog.data
        const update = Boolean(data.id)
        await call(
          update ? '/schedule/' + data.id : '/schedule',
          update ? 'PUT' : 'POST',
          data
        )
        this.formDialog.show = false
        await this.refresh()
        notify(update ? 'Schedule Updated' : 'New schedule created')
      } finally {
        this.saving = false
      }
    },
    updateDialog(id) {
      this.formDialog.data = {...this.schedules.find(s => s.id === id)}
      this.formDialog.show = true
    },
    deleteSchedule(id) {
      Quasar.Dialog.create({
        message:
          'All data will be lost! Are you sure you want to delete this schedule?',
        cancel: true
      }).onOk(async () => {
        try {
          await call('/schedule/' + id, 'DELETE')
          notify('Schedule Deleted')
          await this.refresh()
        } catch (e) {
          error(e)
        }
      })
    },
    scheduleDialogFn(data) {
      this.scheduleDialog = {show: true, data}
    },
    exportCSV() {
      const cols = this.schedulesTable.columns
      return request({
        action: 'ui.download_csv',
        filename: 'schedules.csv',
        columns: cols.map(c => c.label),
        rows: this.schedules.map(row =>
          cols.map(c => (c.format ? c.format(row[c.field], row) : row[c.field]))
        )
      })
    }
  }
}

const details = {
  render: detailsView,
  props: ['schedule', 'appointments'],
  data() {
    return {
      tab: 'info',
      date: today(),
      dateRange: null,
      events: this.appointments.map(a => a.date),
      splitterModel: 60,
      eventsByDate: [],
      unavailableDatesBlocks: [],
      selectedBlock: [],
      unavailableTable: {
        columns: [
          {
            name: 'starts',
            align: 'left',
            label: 'Starts',
            field: 'start_time',
            sortable: true
          },
          {
            name: 'ends',
            align: 'left',
            label: 'Ends',
            field: 'end_time',
            sortable: true
          }
        ],
        pagination: {rowsPerPage: 10}
      }
    }
  },
  async mounted() {
    this.dateChanged(this.date)
    await this.refresh()
  },
  methods: {
    availableDaysFn,
    textSetUnavailable(range) {
      return (
        'Set unavailable ' +
        (typeof range === 'string'
          ? range
          : 'from ' + range.from + ' to ' + range.to)
      )
    },
    timeFormatted(event) {
      const seconds = Math.round(
        (new Date(event.start_time.replace(' ', 'T').replaceAll('/', '-')) -
          Date.now()) /
          1000
      )
      const unit =
        Math.abs(seconds) > 86400
          ? 'day'
          : Math.abs(seconds) > 3600
            ? 'hour'
            : 'minute'
      const relative = new Intl.RelativeTimeFormat().format(
        Math.round(seconds / {day: 86400, hour: 3600, minute: 60}[unit]),
        unit
      )
      return {
        time: event.time,
        fromNow: (seconds > 0 ? 'Starts ' : '') + relative
      }
    },
    dateChanged(date) {
      this.eventsByDate = this.appointments
        .filter(a => a.date === date)
        .sort((a, b) => a.time.localeCompare(b.time))
    },
    async refresh() {
      this.unavailableDatesBlocks = await call(
        '/unavailable/' + this.schedule.id
      )
    },
    async setUnavailableDates() {
      const {from, to} =
        typeof this.dateRange === 'string'
          ? {from: this.dateRange, to: this.dateRange}
          : this.dateRange
      await call('/unavailable', 'POST', {
        schedule: this.schedule.id,
        start_time: from,
        end_time: to
      })
      this.dateRange = null
      await this.refresh()
      notify('Unavailable dates set')
    },
    async deleteUnavailableDate() {
      await call(
        '/unavailable/' + this.schedule.id + '/' + this.selectedBlock[0].id,
        'DELETE'
      )
      this.selectedBlock = []
      await this.refresh()
      notify('Unavailable date deleted')
    }
  }
}

const minutes = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(-2))
const hhmm = n =>
  [Math.floor(n / 60), n % 60].map(t => String(t).padStart(2, '0')).join(':')
function booking(schedule, appointments, blocks) {
  return {
    render: bookingView,
    data() {
      return {
        schedule,
        date: today(),
        timeSlot: null,
        appointments,
        unavailableDatesBlocks: blocks,
        formDialog: {data: {name: '', email: '', text: ''}},
        saving: false,
        paymentDialog: {
          show: false,
          paymentRequest: null,
          paymentHash: null,
          timer: null,
          dismiss: null
        }
      }
    },
    computed: {
      timeSlots() {
        const slots = []
        for (
          let i = minutes(schedule.start_time);
          i <= minutes(schedule.end_time);
          i += 30
        )
          slots.push(hhmm(i))
        return slots
      },
      appointmentDate() {
        if (!this.date || !this.timeSlot) return ''
        return (
          'Appointment at ' +
          this.timeSlot +
          ' on ' +
          Quasar.date.formatDate(new Date(this.date), 'ddd, Do MMM, YYYY')
        )
      }
    },
    watch: {
      date() {
        this.timeSlot = null
      }
    },
    beforeUnmount() {
      this.stopPolling()
    },
    methods: {
      availableDaysFn,
      bookAppointment(time) {
        this.timeSlot = time
      },
      timePassedFn(time) {
        return (
          !this.date ||
          !this.availableDaysFn(this.date) ||
          this.appointments.some(
            a => a.start_time === this.date + ' ' + time
          ) ||
          (this.date === today() &&
            time < Quasar.date.formatDate(Date.now(), 'HH:mm'))
        )
      },
      resetData() {
        this.formDialog.data = {name: '', email: '', text: ''}
        this.timeSlot = null
        this.date = today()
      },
      async createAppointment() {
        if (this.saving) return
        if (!this.timeSlot || this.timePassedFn(this.timeSlot))
          throw new Error('Select an available time.')
        const {name, email, text} = this.formDialog.data
        const end = minutes(this.timeSlot) + 30
        const day =
          end < 1440
            ? this.date
            : Quasar.date.formatDate(
                Quasar.date.addToDate(new Date(this.date), {days: 1}),
                'YYYY/MM/DD'
              )
        this.saving = true
        try {
          const data = {
            name,
            email,
            info: text,
            schedule: schedule.id,
            start_time: this.date + ' ' + this.timeSlot,
            end_time: day + ' ' + hhmm(end % 1440)
          }
          const invoice = await call('/appointment', 'POST', data)
          this.appointments.push(data)
          const payment = this.paymentDialog
          payment.paymentHash = invoice.payment_hash
          payment.paymentRequest = invoice.payment_request
          payment.show = true
          payment.dismiss = Quasar.Notify.create({
            message: 'Waiting for payment...',
            timeout: 0
          })
          payment.timer = setTimeout(
            () => this.check(invoice.payment_hash),
            2500
          )
        } finally {
          this.saving = false
        }
      },
      async check(hash) {
        const p = this.paymentDialog
        if (!p.show || p.paymentHash !== hash) return
        try {
          const result = await call('/appointment/' + schedule.id + '/' + hash)
          if (!p.show || p.paymentHash !== hash) return
          if (result.paid) {
            p.show = false
            this.resetData()
            notify('Sats received, thanks!')
          } else p.timer = setTimeout(() => this.check(hash), 2500)
        } catch (e) {
          this.stopPolling()
          error(e)
        }
      },
      stopPolling() {
        const p = this.paymentDialog
        clearTimeout(p.timer)
        p.dismiss?.()
        p.dismiss = null
      },
      async copyText(text) {
        await Quasar.copyToClipboard(text)
        notify('Invoice copied')
      }
    }
  }
}

async function start() {
  const context = await request({action: 'context'})
  let page = admin
  if (context.public) {
    const id = context.routeParams.schedule
    const s = await call('/schedule/' + id)
    await call('/appointment/purge/' + id)
    page = booking(
      s,
      await call('/appointment/' + id),
      await call('/unavailable/' + id)
    )
  }
  const app = Vue.createApp(page)
  app.use(Quasar, {plugins: {Notify: Quasar.Notify, Dialog: Quasar.Dialog}})
  app.component('schedule-details', details)
  app.component('qrcode-vue', QrcodeVue.default)
  app.config.errorHandler = error
  await followTheme()
  app.mount('#timeslots')
}
start().catch(e => {
  document.querySelector('#timeslots').textContent = e.message
})
