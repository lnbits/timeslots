const adminView = (()=>{
const { createTextVNode: _createTextVNode, resolveComponent: _resolveComponent, withCtx: _withCtx, createVNode: _createVNode, createElementVNode: _createElementVNode, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, toDisplayString: _toDisplayString, createBlock: _createBlock, createCommentVNode: _createCommentVNode, vShow: _vShow, withDirectives: _withDirectives, withModifiers: _withModifiers, resolveDirective: _resolveDirective } = Vue

const _hoisted_1 = { class: "row q-col-gutter-md" }
const _hoisted_2 = { class: "col-12 col-md-8 col-lg-7 q-gutter-y-md" }
const _hoisted_3 = { class: "row items-center no-wrap q-mb-md" }
const _hoisted_4 = { class: "col-auto" }
const _hoisted_5 = {
  key: 0,
  class: "text-left"
}
const _hoisted_6 = {
  key: 1,
  class: "text-left"
}
const _hoisted_7 = { class: "col-12 col-md-4 col-lg-5 q-gutter-y-md" }
const _hoisted_8 = { class: "q-mt-sm" }
const _hoisted_9 = ["onClick"]
const _hoisted_10 = { class: "q-gutter-md" }
const _hoisted_11 = { class: "row" }
const _hoisted_12 = { class: "row" }
const _hoisted_13 = { class: "row items-center justify-end q-gutter-sm" }
const _hoisted_14 = { class: "row items-center justify-end q-gutter-sm" }
const _hoisted_15 = { class: "row" }
const _hoisted_16 = { class: "col-12 col-sm-6 q-pr-sm" }
const _hoisted_17 = { class: "col-12 col-sm-6" }
const _hoisted_18 = { class: "row q-mt-lg" }

return function render(_ctx, _cache) {
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_th = _resolveComponent("q-th")
  const _component_q_tr = _resolveComponent("q-tr")
  const _component_q_td = _resolveComponent("q-td")
  const _component_q_table = _resolveComponent("q-table")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_select = _resolveComponent("q-select")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_toggle = _resolveComponent("q-toggle")
  const _component_q_time = _resolveComponent("q-time")
  const _component_q_popup_proxy = _resolveComponent("q-popup-proxy")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _component_schedule_details = _resolveComponent("schedule-details")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createVNode(_component_q_btn, {
                unelevated: "",
                color: "primary",
                onClick: $event => (_ctx.formDialog.show = true)
              }, {
                default: _withCtx(() => [...(_cache[0] || (_cache[0] = [
                  _createTextVNode("New schedule", -1 /* CACHED */)
                ]))]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["onClick"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }),
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_3, [
                _cache[2] || (_cache[2] = _createElementVNode("div", { class: "col" }, [
                  _createElementVNode("h5", { class: "text-subtitle1 q-my-none" }, "Schedules")
                ], -1 /* CACHED */)),
                _createElementVNode("div", _hoisted_4, [
                  _createVNode(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    onClick: _ctx.exportCSV
                  }, {
                    default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
                      _createTextVNode("Export to CSV", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])
                ])
              ]),
              _createVNode(_component_q_table, {
                dense: "",
                flat: "",
                rows: _ctx.schedules,
                "row-key": "id",
                columns: _ctx.schedulesTable.columns,
                pagination: _ctx.schedulesTable.pagination,
                "onUpdate:pagination": $event => ((_ctx.schedulesTable.pagination) = $event)
              }, {
                header: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_th, {
                          key: col.name,
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createTextVNode(_toDisplayString(col.label), 1 /* TEXT */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                body: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            size: "sm",
                            color: "accent",
                            round: "",
                            dense: "",
                            onClick: $event => (_ctx.scheduleDialogFn(props.row)),
                            icon: "settings_applications"
                          }, null, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            unelevated: "",
                            dense: "",
                            size: "xs",
                            icon: "launch",
                            color: (_ctx.$q.dark.isActive) ? 'grey-7' : 'grey-5',
                            onClick: $event => (_ctx.open(props.row.displayUrl))
                          }, null, 8 /* PROPS */, ["color", "onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.updateDialog(props.row.id)),
                            icon: "edit",
                            color: "cyan"
                          }, null, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.deleteSchedule(props.row.id)),
                            icon: "cancel",
                            color: "pink"
                          }, null, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_td, {
                          key: col.name,
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createTextVNode(_toDisplayString(col.value), 1 /* TEXT */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["rows", "columns", "pagination", "onUpdate:pagination"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }),
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [...(_cache[3] || (_cache[3] = [
              _createElementVNode("div", { class: "row items-center no-wrap q-mb-md" }, [
                _createElementVNode("div", { class: "col" }, [
                  _createElementVNode("h5", { class: "text-subtitle1 q-my-none" }, "Appointments")
                ])
              ], -1 /* CACHED */)
            ]))]),
            _: 1 /* STABLE */
          }),
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createVNode(_component_q_table, {
                dense: "",
                flat: "",
                rows: _ctx.appointments,
                "row-key": "id",
                columns: _ctx.appointmentsTable.columns,
                pagination: _ctx.appointmentsTable.pagination,
                "onUpdate:pagination": $event => ((_ctx.appointmentsTable.pagination) = $event)
              }, {
                header: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_th, {
                          key: col.name,
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createTextVNode(_toDisplayString(col.label), 1 /* TEXT */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                body: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            size: "sm",
                            color: "accent",
                            round: "",
                            dense: "",
                            onClick: $event => (props.expand = !props.expand),
                            icon: props.expand ? 'remove' : 'add'
                          }, null, 8 /* PROPS */, ["onClick", "icon"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_td, {
                          key: col.name,
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createTextVNode(_toDisplayString(col.value), 1 /* TEXT */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]),
                  _withDirectives(_createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_td, { colspan: "100%" }, {
                        default: _withCtx(() => [
                          (props.row.email)
                            ? (_openBlock(), _createElementBlock("div", _hoisted_5, " Email: " + _toDisplayString(props.row.email), 1 /* TEXT */))
                            : _createCommentVNode("v-if", true),
                          (props.row.info)
                            ? (_openBlock(), _createElementBlock("div", _hoisted_6, " Subject: " + _toDisplayString(props.row.info), 1 /* TEXT */))
                            : _createCommentVNode("v-if", true)
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */)
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]), [
                    [_vShow, props.expand]
                  ])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["rows", "columns", "pagination", "onUpdate:pagination"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createElementVNode("div", _hoisted_7, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [...(_cache[4] || (_cache[4] = [
              _createElementVNode("h6", { class: "text-subtitle1 q-my-none" }, "LNbits LN Calendar extension", -1 /* CACHED */)
            ]))]),
            _: 1 /* STABLE */
          }),
          _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
            default: _withCtx(() => [
              _createVNode(_component_q_separator),
              _createVNode(_component_q_list, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "swap_vertical_circle",
                    label: "API info",
                    "content-inset-level": 0.5
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card, {
                        flat: "",
                        class: "q-mb-md"
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card_section, null, {
                            default: _withCtx(() => [
                              _cache[8] || (_cache[8] = _createElementVNode("h5", { class: "text-subtitle1 q-my-none" }, " LN Calendar: A scheduling extension that lets you schedule blocks of time on your calendar and get paid in Bitcoin. ", -1 /* CACHED */)),
                              _createElementVNode("p", null, [
                                _cache[6] || (_cache[6] = _createTextVNode(" Allow users to book time slots on your calendar and get paid in sats. Like Calendly, but with Bitcoin... and better! ", -1 /* CACHED */)),
                                _cache[7] || (_cache[7] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                                _createElementVNode("small", _hoisted_8, [
                                  _cache[5] || (_cache[5] = _createTextVNode(" Created by, ", -1 /* CACHED */)),
                                  _createElementVNode("a", {
                                    class: "text-secondary",
                                    href: "#",
                                    onClick: _withModifiers($event => (_ctx.open('https://github.com/talvasconcelos')), ["prevent"])
                                  }, "Tiago Vasconcelos", 8 /* PROPS */, _hoisted_9)
                                ])
                              ])
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_btn, {
                        flat: "",
                        label: "Swagger API",
                        onClick: $event => (_ctx.open('/docs#/Time%20Slots')),
                        class: "q-mb-md"
                      }, null, 8 /* PROPS */, ["onClick"])
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.formDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.formDialog.show) = $event),
      position: "top",
      onHide: _ctx.resetForm
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl lnbits__dialog-card" }, {
          default: _withCtx(() => [
            _createElementVNode("div", _hoisted_10, [
              _createVNode(_component_q_select, {
                filled: "",
                dense: "",
                "emit-value": "",
                "map-options": "",
                modelValue: _ctx.formDialog.data.wallet,
                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.wallet) = $event),
                options: _ctx.wallets,
                label: "Wallet *"
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
              _createVNode(_component_q_input, {
                filled: "",
                dense: "",
                modelValue: _ctx.formDialog.data.name,
                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.name) = $event),
                modelModifiers: { trim: true },
                type: "text",
                label: "My availability *"
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
              _createElementVNode("div", _hoisted_11, [
                _createVNode(_component_q_select, {
                  class: "col-12 col-sm-6 q-pr-sm",
                  filled: "",
                  dense: "",
                  "map-options": "",
                  "emit-value": "",
                  modelValue: _ctx.formDialog.data.start_day,
                  "onUpdate:modelValue": $event => ((_ctx.formDialog.data.start_day) = $event),
                  options: _ctx.weekdays,
                  label: "Weekday start *"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
                _createVNode(_component_q_select, {
                  class: "col-12 col-sm-6",
                  filled: "",
                  dense: "",
                  "map-options": "",
                  "emit-value": "",
                  modelValue: _ctx.formDialog.data.end_day,
                  "onUpdate:modelValue": $event => ((_ctx.formDialog.data.end_day) = $event),
                  options: _ctx.weekdays,
                  label: "Weekday end *"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"])
              ]),
              _createElementVNode("div", _hoisted_12, [
                _createVNode(_component_q_input, {
                  class: "col-12 col-sm-6 q-pr-sm",
                  filled: "",
                  dense: "",
                  modelValue: _ctx.formDialog.data.start_time,
                  "onUpdate:modelValue": $event => ((_ctx.formDialog.data.start_time) = $event),
                  type: "time",
                  label: "Time start *"
                }, {
                  after: _withCtx(() => [
                    _createVNode(_component_q_icon, {
                      round: "",
                      dense: "",
                      flat: "",
                      name: "schedule",
                      class: "cursor-pointer"
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_popup_proxy, {
                          "transition-show": "scale",
                          "transition-hide": "scale"
                        }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_time, {
                              modelValue: _ctx.formDialog.data.start_time,
                              "onUpdate:modelValue": $event => ((_ctx.formDialog.data.start_time) = $event),
                              format24h: _ctx.formDialog.timeFormat24
                            }, {
                              default: _withCtx(() => [
                                _createElementVNode("div", _hoisted_13, [
                                  _createVNode(_component_q_toggle, {
                                    class: "col-12",
                                    modelValue: _ctx.formDialog.timeFormat24,
                                    "onUpdate:modelValue": $event => ((_ctx.formDialog.timeFormat24) = $event),
                                    label: "24h format"
                                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                                  _withDirectives(_createVNode(_component_q_btn, {
                                    label: "Cancel",
                                    color: "primary",
                                    flat: ""
                                  }, null, 512 /* NEED_PATCH */), [
                                    [_directive_close_popup]
                                  ]),
                                  _withDirectives(_createVNode(_component_q_btn, {
                                    label: "OK",
                                    color: "primary",
                                    flat: ""
                                  }, null, 512 /* NEED_PATCH */), [
                                    [_directive_close_popup]
                                  ])
                                ])
                              ]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "format24h"])
                          ]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    })
                  ]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_input, {
                  class: "col-12 col-sm-6",
                  filled: "",
                  dense: "",
                  modelValue: _ctx.formDialog.data.end_time,
                  "onUpdate:modelValue": $event => ((_ctx.formDialog.data.end_time) = $event),
                  type: "time",
                  label: "Time end *"
                }, {
                  after: _withCtx(() => [
                    _createVNode(_component_q_icon, {
                      round: "",
                      dense: "",
                      flat: "",
                      name: "schedule",
                      class: "cursor-pointer"
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_popup_proxy, {
                          "transition-show": "scale",
                          "transition-hide": "scale"
                        }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_time, {
                              modelValue: _ctx.formDialog.data.end_time,
                              "onUpdate:modelValue": $event => ((_ctx.formDialog.data.end_time) = $event),
                              format24h: _ctx.formDialog.timeFormat24
                            }, {
                              default: _withCtx(() => [
                                _createElementVNode("div", _hoisted_14, [
                                  _createVNode(_component_q_toggle, {
                                    class: "col-12",
                                    modelValue: _ctx.formDialog.timeFormat24,
                                    "onUpdate:modelValue": $event => ((_ctx.formDialog.timeFormat24) = $event),
                                    label: "24h format"
                                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                                  _withDirectives(_createVNode(_component_q_btn, {
                                    label: "Cancel",
                                    color: "primary",
                                    flat: ""
                                  }, null, 512 /* NEED_PATCH */), [
                                    [_directive_close_popup]
                                  ]),
                                  _withDirectives(_createVNode(_component_q_btn, {
                                    label: "OK",
                                    color: "primary",
                                    flat: ""
                                  }, null, 512 /* NEED_PATCH */), [
                                    [_directive_close_popup]
                                  ])
                                ])
                              ]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "format24h"])
                          ]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    })
                  ]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
              ]),
              _createElementVNode("div", _hoisted_15, [
                _createElementVNode("div", _hoisted_16, [
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.formDialog.data.amount,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.amount) = $event),
                    modelModifiers: { number: true },
                    type: "number",
                    label: "Amount *",
                    hint: "How much to pay for an appointment"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ]),
                _createElementVNode("div", _hoisted_17, [
                  _createVNode(_component_q_select, {
                    filled: "",
                    dense: "",
                    "emit-value": "",
                    modelValue: _ctx.formDialog.data.currency,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.currency) = $event),
                    options: _ctx.currencyOptions,
                    label: "Currency *"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"])
                ])
              ]),
              _createElementVNode("div", _hoisted_18, [
                _createVNode(_component_q_btn, {
                  unelevated: "",
                  color: "primary",
                  disable: _ctx.formDialog.data.amount == null || _ctx.formDialog.data.amount < 1 || _ctx.formDialog.data.name == null || _ctx.formDialog.data.wallet == null,
                  type: "button",
                  onClick: _ctx.sendFormData,
                  loading: _ctx.saving,
                  label: _ctx.formDialog.data.id ? 'Update schedule' : 'Create schedule'
                }, null, 8 /* PROPS */, ["disable", "onClick", "loading", "label"]),
                _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                  flat: "",
                  color: "grey",
                  class: "q-ml-auto"
                }, {
                  default: _withCtx(() => [...(_cache[9] || (_cache[9] = [
                    _createTextVNode("Cancel", -1 /* CACHED */)
                  ]))]),
                  _: 1 /* STABLE */
                })), [
                  [_directive_close_popup]
                ])
              ])
            ])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.scheduleDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.scheduleDialog.show) = $event),
      persistent: ""
    }, {
      default: _withCtx(() => [
        _createVNode(_component_schedule_details, {
          schedule: _ctx.scheduleDialog.data,
          appointments: _ctx.appointments.filter(a => a.schedule == _ctx.scheduleDialog.data.id)
        }, null, 8 /* PROPS */, ["schedule", "appointments"])
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
  ]))
}
})()
const detailsView = (()=>{
const { resolveComponent: _resolveComponent, createVNode: _createVNode, withCtx: _withCtx, createElementVNode: _createElementVNode, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, toDisplayString: _toDisplayString, createCommentVNode: _createCommentVNode, createBlock: _createBlock, resolveDirective: _resolveDirective, withDirectives: _withDirectives } = Vue

const _hoisted_1 = { class: "q-pa-md" }
const _hoisted_2 = {
  key: 0,
  class: "q-pa-md"
}
const _hoisted_3 = ["textContent"]
const _hoisted_4 = ["textContent"]
const _hoisted_5 = ["textContent"]
const _hoisted_6 = {
  key: 1,
  class: "q-pa-md"
}
const _hoisted_7 = { class: "q-pa-md" }
const _hoisted_8 = { class: "q-mt-lg" }
const _hoisted_9 = ["textContent"]
const _hoisted_10 = { key: 1 }
const _hoisted_11 = { class: "q-pa-md" }
const _hoisted_12 = { class: "q-mt-lg" }

return function render(_ctx, _cache) {
  const _component_q_tab = _resolveComponent("q-tab")
  const _component_q_tabs = _resolveComponent("q-tabs")
  const _component_q_date = _resolveComponent("q-date")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_splitter = _resolveComponent("q-splitter")
  const _component_q_tab_panel = _resolveComponent("q-tab-panel")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_table = _resolveComponent("q-table")
  const _component_q_tab_panels = _resolveComponent("q-tab-panels")
  const _component_q_card_actions = _resolveComponent("q-card-actions")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createBlock(_component_q_card, { class: "q-pa-lg q-pt-xl lnbits__dialog-card details" }, {
    default: _withCtx(() => [
      _createVNode(_component_q_tabs, {
        modelValue: _ctx.tab,
        "onUpdate:modelValue": $event => ((_ctx.tab) = $event),
        "no-caps": "",
        align: "justify"
      }, {
        default: _withCtx(() => [
          _createVNode(_component_q_tab, {
            name: "info",
            label: "Schedule Info"
          }),
          _createVNode(_component_q_tab, {
            name: "edit_unavailable",
            label: "Unavailable Dates"
          }),
          _createVNode(_component_q_tab, {
            name: "unavailable",
            label: "Set Unavailable"
          })
        ]),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
      _createVNode(_component_q_card_section, { class: "scroll detail-panel" }, {
        default: _withCtx(() => [
          _createVNode(_component_q_tab_panels, {
            modelValue: _ctx.tab,
            "onUpdate:modelValue": $event => ((_ctx.tab) = $event)
          }, {
            default: _withCtx(() => [
              _createVNode(_component_q_tab_panel, { name: "info" }, {
                default: _withCtx(() => [
                  _createVNode(_component_q_splitter, {
                    horizontal: _ctx.$q.screen.lt.sm,
                    modelValue: _ctx.splitterModel,
                    "onUpdate:modelValue": $event => ((_ctx.splitterModel) = $event)
                  }, {
                    before: _withCtx(() => [
                      _createElementVNode("div", _hoisted_1, [
                        _createVNode(_component_q_date, {
                          modelValue: _ctx.date,
                          "onUpdate:modelValue": [$event => ((_ctx.date) = $event), _ctx.dateChanged],
                          events: _ctx.events,
                          "event-color": "primary",
                          options: _ctx.availableDaysFn,
                          "today-btn": ""
                        }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "events", "options"])
                      ])
                    ]),
                    after: _withCtx(() => [
                      (_ctx.eventsByDate.length)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_2, [
                            _createVNode(_component_q_list, { bordered: "" }, {
                              default: _withCtx(() => [
                                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.eventsByDate, (event) => {
                                  return (_openBlock(), _createBlock(_component_q_expansion_item, {
                                    key: event.id,
                                    group: "events",
                                    "expand-separator": "",
                                    icon: "event",
                                    label: event.name,
                                    caption: _ctx.timeFormatted(event).time
                                  }, {
                                    default: _withCtx(() => [
                                      _createVNode(_component_q_card, null, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_card_section, { class: "text-caption" }, {
                                            default: _withCtx(() => [
                                              _createElementVNode("p", {
                                                textContent: _toDisplayString(event.info || 'No description')
                                              }, null, 8 /* PROPS */, _hoisted_3),
                                              _createElementVNode("p", {
                                                class: "q-mt-lg",
                                                textContent: _toDisplayString(_ctx.timeFormatted(event).fromNow)
                                              }, null, 8 /* PROPS */, _hoisted_4),
                                              (event.email)
                                                ? (_openBlock(), _createElementBlock("p", {
                                                    key: 0,
                                                    textContent: _toDisplayString('Contact: '+event.email)
                                                  }, null, 8 /* PROPS */, _hoisted_5))
                                                : _createCommentVNode("v-if", true)
                                            ]),
                                            _: 2 /* DYNAMIC */
                                          }, 1024 /* DYNAMIC_SLOTS */)
                                        ]),
                                        _: 2 /* DYNAMIC */
                                      }, 1024 /* DYNAMIC_SLOTS */)
                                    ]),
                                    _: 2 /* DYNAMIC */
                                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["label", "caption"]))
                                }), 128 /* KEYED_FRAGMENT */))
                              ]),
                              _: 1 /* STABLE */
                            })
                          ]))
                        : (_openBlock(), _createElementBlock("div", _hoisted_6, [...(_cache[0] || (_cache[0] = [
                            _createElementVNode("p", { class: "text-h5" }, "No appointments", -1 /* CACHED */)
                          ]))]))
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["horizontal", "modelValue", "onUpdate:modelValue"])
                ]),
                _: 1 /* STABLE */
              }),
              _createVNode(_component_q_tab_panel, { name: "unavailable" }, {
                default: _withCtx(() => [
                  _cache[1] || (_cache[1] = _createElementVNode("p", { class: "h6" }, "Select days off", -1 /* CACHED */)),
                  _createElementVNode("div", _hoisted_7, [
                    _createVNode(_component_q_date, {
                      modelValue: _ctx.dateRange,
                      "onUpdate:modelValue": $event => ((_ctx.dateRange) = $event),
                      landscape: _ctx.$q.screen.gt.xs,
                      range: "",
                      "today-btn": "",
                      events: _ctx.events,
                      options: _ctx.availableDaysFn
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "landscape", "events", "options"]),
                    _createElementVNode("div", _hoisted_8, [
                      _createElementVNode("p", null, [
                        (_ctx.dateRange)
                          ? (_openBlock(), _createElementBlock("span", {
                              key: 0,
                              textContent: _toDisplayString(_ctx.textSetUnavailable(_ctx.dateRange))
                            }, null, 8 /* PROPS */, _hoisted_9))
                          : (_openBlock(), _createElementBlock("span", _hoisted_10, "Select a date range to be unavailable"))
                      ]),
                      _createVNode(_component_q_btn, {
                        align: "right",
                        color: "primary",
                        label: "Set Unavailable",
                        onClick: _ctx.setUnavailableDates,
                        disable: !_ctx.dateRange
                      }, null, 8 /* PROPS */, ["onClick", "disable"])
                    ])
                  ])
                ]),
                _: 1 /* STABLE */
              }),
              _createVNode(_component_q_tab_panel, { name: "edit_unavailable" }, {
                default: _withCtx(() => [
                  _cache[2] || (_cache[2] = _createElementVNode("p", { class: "h6" }, "Select days off", -1 /* CACHED */)),
                  _createElementVNode("div", _hoisted_11, [
                    _createVNode(_component_q_table, {
                      title: "Availability",
                      rows: _ctx.unavailableDatesBlocks,
                      columns: _ctx.unavailableTable.columns,
                      "row-key": "id",
                      selection: "single",
                      selected: _ctx.selectedBlock,
                      "onUpdate:selected": $event => ((_ctx.selectedBlock) = $event),
                      pagination: _ctx.unavailableTable.pagination,
                      "onUpdate:pagination": $event => ((_ctx.unavailableTable.pagination) = $event)
                    }, null, 8 /* PROPS */, ["rows", "columns", "selected", "onUpdate:selected", "pagination", "onUpdate:pagination"]),
                    _createElementVNode("div", _hoisted_12, [
                      _createVNode(_component_q_btn, {
                        align: "right",
                        color: "primary",
                        label: "Delete Selected",
                        onClick: _ctx.deleteUnavailableDate,
                        disable: !_ctx.selectedBlock.length
                      }, null, 8 /* PROPS */, ["onClick", "disable"])
                    ])
                  ])
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
        ]),
        _: 1 /* STABLE */
      }),
      _createVNode(_component_q_card_actions, { align: "right" }, {
        default: _withCtx(() => [
          _withDirectives(_createVNode(_component_q_btn, {
            flat: "",
            label: "Close"
          }, null, 512 /* NEED_PATCH */), [
            [_directive_close_popup]
          ])
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _: 1 /* STABLE */
  }))
}
})()
const bookingView = (()=>{
const { toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, resolveComponent: _resolveComponent, withCtx: _withCtx, createVNode: _createVNode, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, createTextVNode: _createTextVNode, resolveDirective: _resolveDirective, createBlock: _createBlock, withDirectives: _withDirectives, createCommentVNode: _createCommentVNode } = Vue

const _hoisted_1 = { class: "row q-col-gutter-md justify-center" }
const _hoisted_2 = { class: "col-12 col-lg-8" }
const _hoisted_3 = ["textContent"]
const _hoisted_4 = { class: "row q-mt-md" }
const _hoisted_5 = { class: "q-mb-sm" }
const _hoisted_6 = { class: "column items-center no-wrap scroll times" }
const _hoisted_7 = { class: "text-center q-mb-lg" }
const _hoisted_8 = ["href"]
const _hoisted_9 = { class: "row q-mt-lg" }

return function render(_ctx, _cache) {
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_date = _resolveComponent("q-date")
  const _component_q_item_label = _resolveComponent("q-item-label")
  const _component_q_item_section = _resolveComponent("q-item-section")
  const _component_q_item = _resolveComponent("q-item")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_btn_dropdown = _resolveComponent("q-btn-dropdown")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card = _resolveComponent("q-card")
  const _component_qrcode_vue = _resolveComponent("qrcode-vue")
  const _component_q_responsive = _resolveComponent("q-responsive")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createVNode(_component_q_card, { class: "q-pa-lg" }, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
            default: _withCtx(() => [
              _createElementVNode("h4", {
                class: "q-mt-none q-mb-md",
                textContent: _toDisplayString(_ctx.schedule.name)
              }, null, 8 /* PROPS */, _hoisted_3)
            ]),
            _: 1 /* STABLE */
          }),
          _createVNode(_component_q_separator),
          _createElementVNode("div", _hoisted_4, [
            _createVNode(_component_q_card_section, { class: "col-12 col-md-5" }, {
              default: _withCtx(() => [
                _cache[0] || (_cache[0] = _createElementVNode("div", { class: "text-h6 q-mb-sm" }, "Information", -1 /* CACHED */)),
                _createElementVNode("div", _hoisted_5, [
                  _createVNode(_component_q_input, {
                    modelValue: _ctx.formDialog.data.name,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.name) = $event),
                    modelModifiers: { trim: true },
                    type: "text",
                    label: "Your name ",
                    borderless: _ctx.formDialog.data.name != ''
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "borderless"]),
                  _createVNode(_component_q_input, {
                    class: "q-mb-lg",
                    modelValue: _ctx.formDialog.data.email,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.email) = $event),
                    modelModifiers: { trim: true },
                    type: "email",
                    label: "Your email (optional, if you want a reply)",
                    borderless: _ctx.formDialog.data.email != ''
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "borderless"]),
                  _createVNode(_component_q_input, {
                    modelValue: _ctx.formDialog.data.text,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.text) = $event),
                    type: "textarea",
                    label: "Write a message (optional)",
                    borderless: _ctx.formDialog.data.text != ''
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "borderless"])
                ])
              ]),
              _: 1 /* STABLE */
            }),
            _createVNode(_component_q_card_section, { class: "col-12 col-sm-7 col-md-4" }, {
              default: _withCtx(() => [
                _cache[1] || (_cache[1] = _createElementVNode("div", { class: "text-h6 q-mb-sm" }, "Select date", -1 /* CACHED */)),
                _createVNode(_component_q_date, {
                  modelValue: _ctx.date,
                  "onUpdate:modelValue": $event => ((_ctx.date) = $event),
                  options: _ctx.availableDaysFn,
                  "today-btn": "",
                  class: "full-width"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"])
              ]),
              _: 1 /* STABLE */
            }),
            _createVNode(_component_q_card_section, { class: "col-12 col-sm-5 col-md-3" }, {
              default: _withCtx(() => [
                _cache[4] || (_cache[4] = _createElementVNode("div", { class: "text-h6 q-mb-sm" }, "Select time", -1 /* CACHED */)),
                _createElementVNode("div", _hoisted_6, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.timeSlots, (slot, i) => {
                    return (_openBlock(), _createBlock(_component_q_btn_dropdown, {
                      key: i,
                      class: "q-mb-sm",
                      disable: _ctx.timePassedFn(slot),
                      outline: _ctx.timeSlot != slot,
                      color: _ctx.timePassedFn(slot) ? 'negative' : _ctx.timeSlot != slot ? 'grey' : 'primary',
                      label: slot,
                      "menu-anchor": "bottom middle"
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_list, null, {
                          default: _withCtx(() => [
                            _withDirectives((_openBlock(), _createBlock(_component_q_item, {
                              clickable: "",
                              onClick: $event => (_ctx.bookAppointment(slot))
                            }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_item_section, null, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_item_label, null, {
                                      default: _withCtx(() => [...(_cache[2] || (_cache[2] = [
                                        _createTextVNode("Confirm", -1 /* CACHED */)
                                      ]))]),
                                      _: 1 /* STABLE */
                                    })
                                  ]),
                                  _: 1 /* STABLE */
                                })
                              ]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["onClick"])), [
                              [_directive_close_popup]
                            ]),
                            _withDirectives((_openBlock(), _createBlock(_component_q_item, {
                              clickable: "",
                              onClick: $event => (_ctx.timeSlot = null)
                            }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_item_section, null, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_item_label, null, {
                                      default: _withCtx(() => [...(_cache[3] || (_cache[3] = [
                                        _createTextVNode("Cancel", -1 /* CACHED */)
                                      ]))]),
                                      _: 1 /* STABLE */
                                    })
                                  ]),
                                  _: 1 /* STABLE */
                                })
                              ]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["onClick"])), [
                              [_directive_close_popup]
                            ])
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1024 /* DYNAMIC_SLOTS */)
                      ]),
                      _: 2 /* DYNAMIC */
                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["disable", "outline", "color", "label"]))
                  }), 128 /* KEYED_FRAGMENT */))
                ])
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _createVNode(_component_q_card_section, {
            textContent: _toDisplayString(_ctx.appointmentDate)
          }, null, 8 /* PROPS */, ["textContent"]),
          _createVNode(_component_q_card_section, { class: "row items-end q-mt-lg" }, {
            default: _withCtx(() => [
              _createVNode(_component_q_btn, {
                unelevated: "",
                color: "primary",
                class: "q-mr-md",
                onClick: _ctx.createAppointment,
                loading: _ctx.saving
              }, {
                default: _withCtx(() => [...(_cache[5] || (_cache[5] = [
                  _createTextVNode("Submit", -1 /* CACHED */)
                ]))]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["onClick", "loading"]),
              _createVNode(_component_q_btn, {
                flat: "",
                color: "grey",
                onClick: _ctx.resetData
              }, {
                default: _withCtx(() => [...(_cache[6] || (_cache[6] = [
                  _createTextVNode("Reset", -1 /* CACHED */)
                ]))]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["onClick"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.paymentDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.paymentDialog.show) = $event),
      onHide: _ctx.stopPolling,
      position: "top"
    }, {
      default: _withCtx(() => [
        (!_ctx.paymentDialog.paymentRequest)
          ? (_openBlock(), _createBlock(_component_q_card, {
              key: 0,
              class: "q-pa-lg q-pt-xl lnbits__dialog-card"
            }))
          : (_openBlock(), _createBlock(_component_q_card, {
              key: 1,
              class: "q-pa-lg q-pt-xl lnbits__dialog-card"
            }, {
              default: _withCtx(() => [
                _createElementVNode("div", _hoisted_7, [
                  _createElementVNode("a", {
                    class: "text-secondary",
                    href: 'lightning:' + _ctx.paymentDialog.paymentRequest
                  }, [
                    _createVNode(_component_q_responsive, {
                      ratio: 1,
                      class: "q-mx-xl"
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_qrcode_vue, {
                          size: 320,
                          margin: 3,
                          value: 'lightning:' + _ctx.paymentDialog.paymentRequest.toUpperCase()
                        }, null, 8 /* PROPS */, ["value"])
                      ]),
                      _: 1 /* STABLE */
                    })
                  ], 8 /* PROPS */, _hoisted_8)
                ]),
                _createElementVNode("div", _hoisted_9, [
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "grey",
                    onClick: $event => (_ctx.copyText(_ctx.paymentDialog.paymentRequest))
                  }, {
                    default: _withCtx(() => [...(_cache[7] || (_cache[7] = [
                      _createTextVNode("Copy invoice", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    class: "q-ml-auto"
                  }, {
                    default: _withCtx(() => [...(_cache[8] || (_cache[8] = [
                      _createTextVNode("Close", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }))
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"])
  ]))
}
})()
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
