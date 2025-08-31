sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/type/String",
    "sap/m/ColumnListItem",
    "sap/m/Label",
    "sap/m/SearchField",
    "sap/m/Token",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/odata/v2/ODataModel",
    "sap/ui/table/Column",
    "sap/m/Column",
    "sap/m/Text",
    "sap/m/MessageBox",
    "sap/m/Input",
    "sap/m/ObjectStatus",
    "sap/m/DatePicker",
    "sap/ui/core/Fragment",
    "sap/m/CheckBox",
    "sap/ui/unified/FileUploader",
    "sap/m/ComboBox",
    "sap/m/Select",
    "sap/m/TextArea",
    "sap/m/ObjectIdentifier"
  ],
  /**
   * @param {typeof sap.ui.core.mvc.Controller} Controller
   */
  function(
    Controller,
    JSONModel,
    TypeString,
    ColumnListItem,
    Label,
    SearchField,
    Token,
    Filter,
    FilterOperator,
    ODataModel,
    UIColumn,
    MColumn,
    Text,
    MessageBox,
    Input,
    ObjectStatus,
    DatePicker,
    Fragment,
    CheckBox,
    FileUploader,
    ComboBox,
    Select,
    TextArea,
    ObjectIdentifier
  ) {
    "use strict";
    var oldAllower;
    var oldApprover;
    var newApprover;
    var costcenterFiltered;
    var storageLocationFiltered;
    var destStorageLocationFiltered;
    // GÜNCEL APP
    return Controller.extend(
      "com.reservation.calik.kosovaapp1.controller.MainView", {
        onInit: function() {
          this.oDataModel = this.getOwnerComponent().getModel();
          this.oMainModel = this.getOwnerComponent().getModel("mainModel");
          // this.oMainModel.setSizeLimit(999999);
          this.getView().setModel(this.oMainModel, "mainModel");
          this.oTable = this.byId("idListTable");
          this._initializeFilters();
          this.CreateData = [];
          this.OtherData = [];

          this.oEditableTemplate = new ColumnListItem({
            cells: [
              new ComboBox({
                value: "{mainModel>MovementType}",
                valueState: "{mainModel>MovementTypeValueState}",
                enabled: true,
                showSecondaryValues: true,
                items: {
                  path: "mainModel>/MOVEMENT_TYPE",
                  template: new sap.ui.core.ListItem({
                    text: "{mainModel>Ddtext}",
                    additionalText: "{mainModel>DdTextId}",
                  }),
                },
                change: function(oEvent) {
                  that.selectedMovementType(oEvent);
                }
              }),

              new Input({
                id: "idMat",
                value: "{mainModel>Matnr}",
                valueState: "{mainModel>MatnrValueState}",
                showValueHelp: true,
                valueHelpOnly: true,
                valueHelpRequest: function(oEvent) {
                  that.handleValueHelp(oEvent);
                },
                showSuggestion: true,
                maxSuggestionWidth: "250px",
                suggestionItems: {
                  path: "mainModel>/MATNR",
                  template: new sap.ui.core.ListItem({
                    text: "{mainModel>DdTextId}",
                    additionalText: "{mainModel>Ddtext}",
                  }),
                },
              }),
              new Text({
                text: "{mainModel>Maktx}",
              }),
              new ObjectIdentifier({
                title: "See Long Text",
                titleActive: true,
                titlePress: function(oEvent) {
                  that.onSelectRows(oEvent);
                }
              }),
              new Input({
                value: "{mainModel>Plant}",
                showSuggestion: true,
                showValueHelp: true,
                valueHelpOnly: true,
                valueState: "{mainModel>PlantValueState}",
                valueHelpRequest: function(oEvent) {
                  that.handleValueHelp(oEvent);
                },
                maxSuggestionWidth: "250px",
                suggestionItems: {
                  path: "mainModel>/PLANT",
                  template: new sap.ui.core.ListItem({
                    text: "{mainModel>DdTextId}",
                    additionalText: "{mainModel>Ddtext}",
                  }),
                },
              }),
              new Input({
                value: "{mainModel>Lgort}",
                showValueHelp: true,
                valueHelpOnly: true,
                valueState: "{mainModel>LgortValueState}",
                valueHelpRequest: function(oEvent) {
                  that.handleValueHelp(oEvent);
                },
                maxSuggestionWidth: "250px",
                showSuggestion: true,
                suggestionItems: {
                  path: "mainModel>/STORAGE",
                  template: new sap.ui.core.ListItem({
                    text: "{mainModel>DdTextId}",
                    additionalText: "{mainModel>Ddtext}",
                  }),
                },
              }),
              new Text({
                text: "{mainModel>Lgobe}",
              }),
              new Input({
                value: "{= ${mainModel>MatPspnr} === '00000000' ? ''  : ${mainModel>MatPspnr}}",
                showValueHelp: true,
                valueHelpOnly: true,
                enabled: "{mainModel>isProjectEnabled}",
                valueState: "{mainModel>ProjectValueState}",
                valueHelpRequest: function(oEvent) {
                  that.handleValueHelp(oEvent);
                },
                showSuggestion: true,
                suggestionItems: {
                  path: "mainModel>/PROJECT",
                  template: new sap.ui.core.ListItem({
                    text: "{mainModel>DdTextId}",
                    additionalText: "{mainModel>Ddtext}",
                  }),
                },
              }),
              new Input({
                value: "{mainModel>RequestValue}", // Menge yerine RequestValue eklendi - 04.07.24-asayar
                valueState: "{mainModel>RequestValueValueState}", // UnitValueState yerine RequestValueValueState eklendi - 04.07.24-asayar
                description: "{mainModel>Meins}"
              }),
              new Input({
                id: "idDestinationPlantInput",
                value: "{mainModel>DestinationPlant}",
                valueState: "{mainModel>DestinationPlantValueState}",
                showValueHelp: true,
                valueHelpOnly: true,
                editable: "{mainModel>isDestinationPlantEnabled}",
                valueHelpRequest: function(oEvent) {
                  that.handleValueHelp(oEvent);
                },
                showSuggestion: true,
                suggestionItems: {
                  path: "mainModel>/PLANT",
                  template: new sap.ui.core.ListItem({
                    text: "{mainModel>DdTextId}",
                    additionalText: "{mainModel>Ddtext}",
                  }),
                },
              }),
              new Input({
                value: "{mainModel>DestinationLgort}",
                enabled: "{mainModel>isDestinationStorageEnabled}",
                valueState: "{mainModel>DestinationLgortValueState}",
                showValueHelp: true,
                valueHelpOnly: true,
                valueHelpRequest: function(oEvent) {
                  that.handleValueHelp(oEvent);
                },
                showSuggestion: true,
                suggestionItems: {
                  path: "mainModel>/STORAGE",
                  template: new sap.ui.core.ListItem({
                    text: "{mainModel>DdTextId}",
                    additionalText: "{mainModel>Ddtext}",
                  }),
                },
              }),
              new Text({
                text: "{mainModel>DestinationLgobe}",
              }),
              new sap.m.ComboBox({
                selectedKey: "{mainModel>ValuationType}",
                // items: {
                //   path: "mainModel>/ReservationData/0/ValiatonType",
                //   template: new sap.ui.core.Item({
                //     key: "{mainModel>Bwtar}",
                //     text: "{mainModel>Bwtar}",
                //   }),
                // },
                // ontap: function (oEvent) {
                //   that._fillValuationTypeFromCB(oEvent);
                // },
                enabled: true,
              }).attachBrowserEvent("click", function(oEvent) {
                that._fillValuationTypeFromCB(oEvent);
              }),
              new Input({
                value: "{mainModel>Requester}",
                showValueHelp: true,
                valueHelpOnly: true,
                maxSuggestionWidth: "500px",
                valueState: "{mainModel>RequesterValueState}",
                valueHelpRequest: function(oEvent) {
                  that.handleValueHelpUser(oEvent);
                },
                showSuggestion: true,
                suggestionItems: {
                  path: "mainModel>/USERNAME",
                  template: new sap.ui.core.ListItem({
                    text: "{mainModel>Ddtext}",
                    additionalText: "{mainModel>DdTextId}",
                  }),
                },
              }),
              new Text({
                text: "{mainModel>RequesterName}",
              }),
              new Input({
                value: "{mainModel>Member1}",
                valueState: "{mainModel>Member1ValueState}",
                valueHelpOnly: true,
                showValueHelp: true,
                valueHelpRequest: function(oEvent) {
                  that.handleValueHelpUser(oEvent);
                },
                showSuggestion: true,
                suggestionItems: {
                  path: "mainModel>/REQUESTIONER",
                  template: new sap.ui.core.ListItem({
                    text: "{mainModel>Ddtext}",
                    additionalText: "{mainModel>DdTextId}",
                  }),
                },
              }),
              new Input({
                value: "{mainModel>Member2}",
                showValueHelp: true,
                valueHelpOnly: true,
                valueHelpRequest: function(oEvent) {
                  that.handleValueHelpUser(oEvent);
                },
                suggestionItems: {
                  path: "mainModel>/USERNAME",
                  template: new sap.ui.core.ListItem({
                    text: "{mainModel>Ddtext}",
                    additionalText: "{mainModel>DdTextId}",
                  }),
                },
                editable: false,
              }),
              // new CheckBox({
              //   enabled: true,
              //   select: function (oEvent) {
              //     that.handleConsumtionSelect(oEvent);
              //   },
              //   selected: "{= ${mainModel>Consumption} === '' ? false : true}",
              // }),
              // new ComboBox({
              //   value: "{mainModel>MovementType}",
              //   enabled: true,
              //   showSecondaryValues: true,
              //   items: {
              //     path: "mainModel>/MOVEMENT_TYPE",
              //     template: new sap.ui.core.ListItem({
              //       text: "{mainModel>Ddtext}",
              //       additionalText: "{mainModel>DdTextId}",
              //     }),
              //   },
              //   change: function (oEvent) {
              //     that.selectedMovementType(oEvent);
              //   }
              // }),

              new Text({
                text: "{mainModel>ReservationNo}",
              }),

              // new Input({
              //   value: "{mainModel>AssetNo}",
              //   valueState: "{mainModel>AssetNoValueState}",
              //   showValueHelp: true,
              //   valueHelpOnly: true,
              //   enabled: "{mainModel>isAssetNoEnabled}",
              //   valueHelpRequest: function (oEvent) {
              //     that.handleValueHelp(oEvent);
              //   },
              //   showSuggestion: true,
              //   suggestionItems: {
              //     path: "mainModel>/ASSET_NO",
              //     template: new sap.ui.core.ListItem({
              //       text: "{mainModel>Ddtext}",
              //       additionalText: "{mainModel>DdTextId}",
              //     }),
              //   },
              // }),
              new Text({
                text: "",
              }),
              new Input({
                value: "{mainModel>CostCenter}",
                valueState: "{mainModel>CostCenterValueState}",
                showValueHelp: true,
                valueHelpOnly: true,
                enabled: "{mainModel>isCostCenterEnabled}",
                valueHelpRequest: function(oEvent) {
                  that.handleValueHelp(oEvent);
                },
                showSuggestion: true,
                suggestionItems: {
                  path: "mainModel>/COSTCENTER",
                  template: new sap.ui.core.ListItem({
                    text: "{mainModel>Ddtext}",
                    additionalText: "{mainModel>DdTextId}",
                  }),
                },
              }),
              new Input({
                value: "{mainModel>TsCode}",
                valueState: "{mainModel>TsCodeValueState}",
                showValueHelp: false,
                valueHelpOnly: false,
                enabled: "{mainModel>isTsCodeEnabled}",
                // valueHelpRequest: function (oEvent) {
                //   that.handleValueHelp(oEvent);
                // },
                // showSuggestion: true,
                // suggestionItems: {
                //   path: "mainModel>/TSCODE",
                //   template: new sap.ui.core.ListItem({
                //     text: "{mainModel>Ddtext}",
                //     additionalText: "{mainModel>DdTextId}",
                //   }),
                // },
              }),
              new TextArea({
                value: "{mainModel>Location}",
                valueState: "{mainModel>TsCodeValueState}",
                enabled: "{mainModel>isTsCodeEnabled}",
                maxLength: 40
              }),
              //19.07.24-asayar<
              new Text({
                text: "",
              }),
              new Text({
                text: "",
              }),
              new Text({
                text: "",
              }),
              new Text({
                text: "",
              }),
              new Text({
                text: "",
              }),
              new Text({
                text: "",
              }),
              new Text({
                text: "",
              }),

              new DatePicker({
                // required: true,
                // valueState: "{mainModel>PostingDateValueState}",
                value: "{mainModel>RequestDate}",
                valueDate: "{mainModel>RequestDate}",
                valueFormat: "yyyyMMdd",
                editable: false
              }),
              //>

            ],
          });

          this.oDocumentTemplate = new ColumnListItem({
            cells: [
              new Text({
                text: "{mainModel>MovementType}",
              }),
              new Text({
                text: "{mainModel>Matnr}",
              }),
              new Text({
                text: "{mainModel>Maktx}",
              }),
              new ObjectIdentifier({
                title: "See Long Text",
                titleActive: true,
                titlePress: function(oEvent) {
                  that.onSelectRows(oEvent);
                }
              }),
              new Text({
                text: "{mainModel>Plant}",
              }),
              new Text({
                text: "{mainModel>Lgort}",
              }),
              new Text({
                text: "{mainModel>Lgobe}",
              }),
              new Text({
                text: "{= ${mainModel>MatPspnr} === '00000000' ? ''  : ${mainModel>MatPspnr}}",
              }),
              new Input({
                value: "{mainModel>ApproveValue}", // Menge yerine ApproveValue eklendi 04.07.24-asayar
                description: "{mainModel>Meins}",
                //editable: "{mainModel>/tableVisible/posting}",
                editable: false
              }),
              new Text({
                text: "{mainModel>DestinationPlant}",
              }),
              new Text({
                text: "{mainModel>DestinationLgort}",
              }),
              new Text({
                text: "{mainModel>Bwtar}",
              }),
              new Text({
                text: "{mainModel>Requester}",
              }),
              new Text({
                text: "{mainModel>RequesterName}",
              }),
              new Text({
                text: "{mainModel>Member1}",
              }),
              new Text({
                text: "{mainModel>Member2}",
              }),
              // new CheckBox({
              //   enabled: false,
              //   selected: "{= ${mainModel>Consumption} === 'X' ? true : false}",
              //   // selected : true,
              //   select: function (oEvent) {
              //     that.handleConsumtionSelect(oEvent);
              //   },
              // }),
              // new Text({
              //   text: "{mainModel>MovementType}",
              // }),
              new Text({
                text: "",
              }),
              new Text({
                text: "{mainModel>ReservationNo}",
              }),
              new Text({
                text: "",
              }),
              new Text({
                text: "",
              }),
              new Text({
                text: "{mainModel>TsCode}",
              }),
              new Text({
                text: "{mainModel>Location}",
              }),
              // new Text({
              //   text: "",
              // }),
              // new Text({
              //   text: "",
              // }),
              // new Text({
              //   text: "{mainModel>AssetNo}",
              // }),
              // new Text({
              //   text: "",
              // }),
              new Text({
                text: "{mainModel>DestinationPlant}",
              }),
              new Text({
                text: "{mainModel>DestinationLgort}",
              }),
              new Text({
                text: "{mainModel>Requester}",
              }),
              new Text({
                text: "{mainModel>RequesterName}",
              }),
              new ObjectStatus({
                  text: "{= ${mainModel>Status} === '1' ? 'Approved' : ${mainModel>Status} === '2' ? 'Waiting for Manager' : ${mainModel>Status} === '4' ? 'Waiting for Allower' : 'Rejected' }",
                icon: "{= ${mainModel>Status} === '1' ? 'sap-icon://sys-enter-2' : " +
                  "(${mainModel>Status} === '2' || ${mainModel>Status} === '4') ? 'sap-icon://information' : " +
                  "'sap-icon://error' }",

                state: "{= ${mainModel>Status} === '1' ? 'Success' : " +
                  "(${mainModel>Status} === '2' || ${mainModel>Status} === '4') ? 'Information' : " +
                  "'Error' }"
              }),
              new Text({
                text: "",
              }),
              //19.07.24-asayar<
              new Text({
                text: "",
              }),
              new DatePicker({
                // required: true,
                // valueState: "{mainModel>PostingDateValueState}",
                value: "{mainModel>RequestDate}",
                valueDate: "{mainModel>RequestDate}",
                valueFormat: "yyyyMMdd",
                editable: false
              }),
              //>
            ],
          });

          this.oPostTemplate = new ColumnListItem({
            cells: [
              new Text({
                text: "{mainModel>MovementType}",
              }),
              new Text({
                text: "{mainModel>Matnr}",
              }),
              new Text({
                text: "{mainModel>Maktx}",
              }),
              new ObjectIdentifier({
                title: "See Long Text",
                titleActive: true,
                titlePress: function(oEvent) {
                  that.onSelectRows(oEvent);
                }
              }),
              new Text({
                text: "{mainModel>Plant}",
              }),
              new Text({
                text: "{mainModel>Lgort}",
              }),
              new Text({
                text: "{mainModel>Lgobe}",
              }),
              new Text({
                text: "{= ${mainModel>MatPspnr} === '00000000' ? ''  : ${mainModel>MatPspnr}}",
              }),
              new Input({
                value: "{mainModel>Menge}",
                description: "{mainModel>Meins}",
                //editable: "{mainModel>/tableVisible/posting}",
                editable: "{= ( ${mainModel>MovementType} === '415' && ${mainModel>Meins} !== 'M' ) ? false : true}",
              }),
              new Text({
                text: "{mainModel>DestinationPlant}",
              }),
              new Text({
                text: "{mainModel>DestinationLgort}",
              }),
              new Text({
                text: "{mainModel>Bwtar}",
              }),
              new Text({
                text: "",
              }),
              new Text({
                text: "",
              }),
              new Text({
                text: "{mainModel>Requester}",
              }),
              new Text({
                text: "{mainModel>Member1}",
              }),
              new Text({
                text: "{mainModel>Member2}",
              }),
              // new CheckBox({
              //   enabled: false,
              //   selected: "{= ${mainModel>Consumption} === 'X' ? true : false}",
              //   // selected : true,
              //   select: function (oEvent) {
              //     that.handleConsumtionSelect(oEvent);
              //   },
              // }),
              // new Text({
              //   text: "{mainModel>MovementType}",
              // }),
              new Text({
                text: "{mainModel>ReservationNo}",
              }),
              // new Text({
              //   text: "{mainModel>AssetNo}",
              // }),
              new Input({
                value: "{mainModel>AssetNo}",
                valueState: "{mainModel>AssetNoValueState}",
                showValueHelp: true,
                valueHelpOnly: true,
                enabled: "{= ${mainModel>MovementType} === '241' ? true : false}",
                valueHelpRequest: function(oEvent) {
                  that.handleValueHelp(oEvent);
                },
                showSuggestion: true,
                suggestionItems: {
                  path: "mainModel>/ASSET_NO",
                  template: new sap.ui.core.ListItem({
                    text: "{mainModel>Ddtext}",
                    additionalText: "{mainModel>DdTextId}",
                  }),
                },
              }),
              new Input({
                value: "{mainModel>CostCenter}",
                valueState: "{mainModel>CostCenterValueState}",
                editable: "{= ${mainModel>Consumption} === 'X' ? true : false   }",
              }),
              new Text({
                text: "{mainModel>TsCode}",
              }),
              new Text({
                text: "{mainModel>Location}",
              }),
              new Text({
                text: "{mainModel>DestinationPlant}",
              }),
              new Text({
                text: "{mainModel>DestinationLgort}",
              }),
              new Text({
                text: "{mainModel>Requester}",
              }),
              new Text({
                text: "{mainModel>RequesterName}",
              }),
              new ObjectStatus({
                text: "{= ${mainModel>Status} === '1' ? 'Approved' : ${mainModel>Status} === '2' ? 'Waiting' :   'Rejected'  }",
                icon: "{= ${mainModel>Status} === '1' ? 'sap-icon://sys-enter-2' : ${mainModel>Status} === '2' ? 'sap-icon://information' :   'sap-icon://error'  }",
                state: "{= ${mainModel>Status} === '1' ? 'Success' : ${mainModel>Status} === '2' ? 'Information' :   'Error'  }",
              }),
              new DatePicker({
                required: true,
                valueState: "{mainModel>PostingDateValueState}",
                value: "{mainModel>PostingDate}",
                valueDate: "{mainModel>PostingDate}",
                valueFormat: "yyyyMMdd"
              }),
              new Text({
                text: "{mainModel>Mblnr}",
              }),
              //19.07.24-asayar<
              new DatePicker({
                // required: true,
                // valueState: "{mainModel>PostingDateValueState}",
                value: "{mainModel>RequestDate}",
                valueDate: "{mainModel>RequestDate}",
                valueFormat: "yyyyMMdd",
                editable: false
              }),
              //>
              new FileUploader({
                uploadComplete: function(oEvent) {
                  that.onUpload(oEvent);
                },
                uploadStart: function(oEvent) {
                  that.onUpload(oEvent);
                },
                change: function(oEvent) {
                  that.onUpload(oEvent);
                },
                buttonOnly: true,
              }),
            ],
          });

          this.rebindTable(this.oEditableTemplate, "Edit");
          var that = this;

          var controlModel = {
            creating: true,
            document: false,
            posting: false,
            headerText: "Creating Approval Program",
          };

          this.oMainModel.setProperty("/FiltDate", "");
          this.oMainModel.setProperty("/FiltDate2", "");
          this.oMainModel.setProperty("/tableVisible", controlModel);
          //take values for searchhelps
          var oEntry = {
            Key: "",
            CallType: "",
            SearchHelpSet: [],
            SearchHelpNameSet: [{
              Name: "MATNR"
            }, {
              Name: "PLANT"
            }, {
              Name: "LGORT"
            }, {
              Name: "PROJECT"
            }, {
              Name: "MAT_PSPNR"
            }, {
              Name: "USERNAME"
            }, {
              Name: "MOVEMENT_TYPE"
            }, {
              Name: "REQUESTER"
            }, {
              Name: "REQUESTIONER"
            }, {
              Name: "ASSET_NO"
            }, {
              Name: "COSTCENTER"
            }, {
              Name: "ZMM_D_TS_CODE"
            }, {
              Name: "ZMM_D_RES_NO" //18.07.24-asayar
            }],
          };

          //Kaldırılacak
          that.Serials = [];

          this.oDataModel.create("/GetListSet", oEntry, {
            success: function(odata, Response) {
              if (odata !== "" || odata !== undefined) {
                var data = Response.data.SearchHelpSet.results;

                var oSearchHelp = data.reduce(function(r, a) {
                  r[a.Domname] = r[a.Domname] || [];
                  r[a.Domname].push(a);
                  return r;
                }, Object.create(null));

                that.oMainModel.setProperty("/MATNR", oSearchHelp.MATNR);
                that.oMainModel.setProperty("/PLANT", oSearchHelp.PLANT);
                that.oMainModel.setProperty("/STORAGE", oSearchHelp.LGORT);
                that.oMainModel.setProperty("/USERNAME", oSearchHelp.USERNAME);
                that.oMainModel.setProperty("/PROJECT", oSearchHelp.PROJECT);
                that.oMainModel.setProperty("/MOVEMENT_TYPE", oSearchHelp.MOVEMENT_TYPE);
                that.oMainModel.setProperty("/REQUESTIONER", oSearchHelp.REQUESTIONER);
                that.oMainModel.setProperty("/REQUESTER", oSearchHelp.REQUESTER);
                that.oMainModel.setProperty("/ASSET_NO", oSearchHelp.ASSET_NO);
                that.oMainModel.setProperty("/COSTCENTER", oSearchHelp.COSTCENTER);
                that.oMainModel.setProperty("/TSCODE", oSearchHelp.ZMM_D_TS_CODE);
                that.oMainModel.setProperty("/RESNO", oSearchHelp.ZMM_D_RES_NO);
                console.log(oSearchHelp);
              }
            },
            error: function(cc, vv) {
              MessageBox.error("An error has occured.");
            },
          });
        },

        onUpload: function(event) {
          var that = this;
          var sPath = event
            .getSource()
            .oPropagatedProperties.oBindingContexts.mainModel.getPath();
          var file = event.getParameter("files")[0];
          var reader = new FileReader();
          reader.onload = function(e) {
            var data = new Uint8Array(e.target.result);
            var workbook = XLSX.read(data, {
              type: "array",
            });

            workbook.SheetNames.forEach(function(sheetName) {
              var XL_row_object = XLSX.utils.sheet_to_row_object_array(
                workbook.Sheets[sheetName]
              );
              var json_object = JSON.stringify(XL_row_object);

              //Add serialNo to model
              var oEntry = [];
              for (let i in XL_row_object) {
                oEntry.push({
                  Value: XL_row_object[i].Serials.toString(),
                  Key: "",
                  Mandt: "",
                  ReservationNo: "",
                });
              }
              console.log(json_object);

              that.oMainModel.setProperty(sPath + "/SerialNoSet", oEntry);
              that.oMainModel.refresh();
            });
            // Extract data from the first sheet
            //   var worksheet = workbook.Sheets[workbook.SheetNames[0]];
            //   var jsonData = XLSX.utils.sheet_to_json(worksheet);
            //   // Use the jsonData as desired (e.g., display in a table, perform operations, etc.)
            //   console.log(jsonData);
            // //  that.byId("textArea").setValue(JSON.stringify(jsonData));
          };
          reader.readAsArrayBuffer(file);
        },

        handleValueHelpUser: function(oEvent) {
          var that = this;
          var oView = this.getView();
          this.input = oEvent.getSource();

          // create value help dialog
          if (!that._pValueHelpDialog) {
            that._pValueHelpDialog = Fragment.load({
              id: oView.getId(),
              name: "com.reservation.calik.kosovaapp1.view.searchHelps.UserValueHelp",
              controller: this,
            }).then(function(oValueHelpDialog) {
              oView.addDependent(oValueHelpDialog);
              return oValueHelpDialog;
            });
          }

          that._pValueHelpDialog.then(function(oValueHelpDialog) {
            if (that.input.getBinding("value").sPath === "Member1") {
              var path = that.input.getBinding("value").getResolvedPath().split("Member1")[0];
              that.getApproversList(path);
            }
            // open value help dialog and bind model
            oValueHelpDialog
              .getAggregation("_dialog")
              .getAggregation("content")[1]
              .bindAggregation(
                "items",
                "mainModel>" + that.input.getBindingPath("suggestionItems"),
                oView.byId("idListTemplate")
              );
            oValueHelpDialog.open();
          });
        },
        handleValueHelp: function(oEvent) {
          var that = this;
          var oView = this.getView();
          this.input = oEvent.getSource();

          if (that.input.getBinding("value").getPath() === "CostCenter") {
            var sPath = that.input.getBinding("value").getResolvedPath().split("CostCenter")[0];
            this.getCostCenter(sPath).then(function() {
              that.oMainModel.setProperty("/COSTCENTER", costcenterFiltered);
              if (!that._pValueHelpDialog) {
                that._pValueHelpDialog = Fragment.load({
                  id: oView.getId(),
                  name: "com.reservation.calik.kosovaapp1.view.searchHelps.TableValueHelp",
                  controller: this,
                }).then(function(oValueHelpDialog) {
                  oView.addDependent(oValueHelpDialog);
                  return oValueHelpDialog;
                });
              }

              that._pValueHelpDialog.then(function(oValueHelpDialog) {
                // open value help dialog and bind model
                oValueHelpDialog
                  .getAggregation("_dialog")
                  .getAggregation("content")[1]
                  .bindAggregation(
                    "items",
                    "mainModel>" + that.input.getBindingPath("suggestionItems"),
                    oView.byId("idListTemplate")
                  );
                oValueHelpDialog.open();
              });
            });
          } else if (that.input.getBinding("value").getPath() === "Lgort") {
            var sPath = that.input.getBinding("value").getResolvedPath().split("Lgort")[0];
            this.getStorageLocation(sPath).then(function() {
              that.oMainModel.setProperty("/STORAGE", storageLocationFiltered);
              if (!that._pValueHelpDialog) {
                that._pValueHelpDialog = Fragment.load({
                  id: oView.getId(),
                  name: "com.reservation.calik.kosovaapp1.view.searchHelps.TableValueHelp",
                  controller: this,
                }).then(function(oValueHelpDialog) {
                  oView.addDependent(oValueHelpDialog);
                  return oValueHelpDialog;
                });
              }

              that._pValueHelpDialog.then(function(oValueHelpDialog) {
                // open value help dialog and bind model
                oValueHelpDialog
                  .getAggregation("_dialog")
                  .getAggregation("content")[1]
                  .bindAggregation(
                    "items",
                    "mainModel>" + that.input.getBindingPath("suggestionItems"),
                    oView.byId("idListTemplate")
                  );
                oValueHelpDialog.open();
              });
            });
          } else if (that.input.getBinding("value").getPath() === "DestinationLgort") {
            var sPath = that.input.getBinding("value").getResolvedPath().split("DestinationLgort")[0];
            this.getDestStorageLocation(sPath).then(function() {
              that.oMainModel.setProperty("/STORAGE", destStorageLocationFiltered);
              if (!that._pValueHelpDialog) {
                that._pValueHelpDialog = Fragment.load({
                  id: oView.getId(),
                  name: "com.reservation.calik.kosovaapp1.view.searchHelps.TableValueHelp",
                  controller: this,
                }).then(function(oValueHelpDialog) {
                  oView.addDependent(oValueHelpDialog);
                  return oValueHelpDialog;
                });
              }

              that._pValueHelpDialog.then(function(oValueHelpDialog) {
                // open value help dialog and bind model
                oValueHelpDialog
                  .getAggregation("_dialog")
                  .getAggregation("content")[1]
                  .bindAggregation(
                    "items",
                    "mainModel>" + that.input.getBindingPath("suggestionItems"),
                    oView.byId("idListTemplate")
                  );
                oValueHelpDialog.open();
              });
            });
          } else {
            // create value help dialog
            if (!that._pValueHelpDialog) {
              that._pValueHelpDialog = Fragment.load({
                id: oView.getId(),
                name: "com.reservation.calik.kosovaapp1.view.searchHelps.TableValueHelp",
                controller: this,
              }).then(function(oValueHelpDialog) {
                oView.addDependent(oValueHelpDialog);
                return oValueHelpDialog;
              });
            }

            that._pValueHelpDialog.then(function(oValueHelpDialog) {
              // open value help dialog and bind model
              oValueHelpDialog
                .getAggregation("_dialog")
                .getAggregation("content")[1]
                .bindAggregation(
                  "items",
                  "mainModel>" + that.input.getBindingPath("suggestionItems"),
                  oView.byId("idListTemplate")
                );
              oValueHelpDialog.open();
            });
          }
        },

        _handleValueHelpSearch: function(evt) {
          var sValue = evt.getParameter("value");
          var oFilter = new Filter({
            filters: [
              new Filter(
                "DdTextId",
                sap.ui.model.FilterOperator.Contains,
                sValue
              ),
              new Filter(
                "Ddtext",
                sap.ui.model.FilterOperator.Contains,
                sValue
              ),
            ],
          });
          evt.getSource().getBinding("items").filter([oFilter]);
        },

        _handleValueHelpClose: function(evt) {
          var oSelectedItem = evt.getParameter("selectedItem");
          var bindingValue = this.input.getBindingPath("value");
          if (bindingValue === "MatPspnr") {
            /*
            /09.08.24-asayar tabloya growing ekleyince buradaki kod çalışmadı bu sebeple path için yeni kod yazıldı
            */
            // var index = this.input.sId.split("idListTable-")[1];
            // var sPath = "/ReservationData/" + index + "/";
            var aPath = this.input.getBindingContext("mainModel").getPath()
            var sPath = aPath + "/";
          } else {
            var sPath = this.input
              .getBinding("value")
              .getResolvedPath()
              .slice(0, 19);
          }

          if (oSelectedItem) {
            this.input.setValue(oSelectedItem.getDescription());

            if (bindingValue === "Plant") {
              // this.oMainModel.setProperty(
              //   sPath + "DestinationPlant",
              //   oSelectedItem.getTitle()
              // );
              //fill valuation type from matnr and plant values
              if (this.oMainModel.getProperty(sPath + "Mantr") !== "") {
                this._fillValuationType(sPath);
              }
            }
            this.oMainModel.refresh();
          }
          if (bindingValue === "Matnr") {
            //set meins for material
            var meins = evt
              .getParameters()
              .selectedContexts[0].getObject().DomvalLd;
            this.oMainModel.setProperty(sPath + "Meins", meins);

            var maktx = oSelectedItem.getTitle();
            this.oMainModel.setProperty(sPath + "Maktx", maktx);

            //fill valuation type from matnr and plant values
            if (this.oMainModel.getProperty(sPath + "Plant") !== "") {
              this._fillValuationType(sPath);
            }

            this.oMainModel.refresh();
          }
          if (bindingValue === "Lgort") {
            var lgobe = oSelectedItem.getTitle();
            this.oMainModel.setProperty(sPath + "Lgobe", lgobe);
            this.oMainModel.refresh();
          }

          if (bindingValue === "AssetNo") {
            var asset = evt
              .getParameters()
              .selectedContexts[0].getObject().Ddtext;
            this.oMainModel.setProperty(sPath + "/AssetNo", asset);
            this.input.setValue(oSelectedItem.getTitle());
          }

          if (bindingValue === "MatPspnr") {
            var matPspnr = oSelectedItem.getDescription();
            this.oMainModel.setProperty(sPath + "/MatPspnr", matPspnr);
          }

          if (bindingValue === "Requester") {
            this.input.setValue(oSelectedItem.getTitle());
            this.oMainModel.setProperty(sPath + "/RequesterName", oSelectedItem.getDescription());
          }

          if (bindingValue === "Member1") {
            this.input.setValue(oSelectedItem.getDescription());
          }

          if (bindingValue === "DestinationLgort") {
            var destLgobe = oSelectedItem.getTitle();
            this.oMainModel.setProperty(sPath + "DestinationLgobe", destLgobe);
            this.oMainModel.refresh();
          }

          if (bindingValue === "TsCode") {
            this.input.setValue(oSelectedItem.getDescription());
          }
          evt.getSource().getBinding("items").filter([]);

          // if (this._pValueHelpDialog) {
          //   delete this._pValueHelpDialog;
          // }

        },

        _fillValuationTypeFromCB: function(oEvent) {
          let that = this;
          /*
          /09.08.24-asayar tabloya growing ekleyince buradaki kod çalışmadı bu sebeple path için yeni kod yazıldı <
          */
          // let index = oEvent.currentTarget.id.split("idListTable-")[1];
          // let path = this.oMainModel.getProperty("/ReservationData/" + index);

          let sControlId = oEvent.currentTarget.id;
          let oComboBox = sap.ui.getCore().byId(sControlId);
          let sPath = oComboBox.getBindingContext("mainModel").getPath();
          let path = that.oMainModel.getProperty(sPath);
          let index = sPath.split("/")[2];

          //>
          let matnr = path.Matnr;
          let plant = path.Plant;
          //let pathNumber = path.slice(17, 18);
          var oEntry = {
            Key: "",
            CallType: "R",
            ReservationImValTypeSet: [{
              Matnr: matnr,
              Bwkey: plant,
            }, ],
            ReservationExValTypeSet: [],
          };

          this.oDataModel.create("/GetListSet", oEntry, {
            success: function(odata, Response) {
              var data = Response.data.ReservationExValTypeSet.results;
              that.oMainModel.setProperty("/ReservationData/" + index + "/ValiatonType", data);
              let ComboBox = that
                .getView()
                .byId("idListTable")
                .getItems()[index].getCells()[12];

              ComboBox.bindAggregation("items", {
                path: "mainModel>/ReservationData/" + index + "/ValiatonType",
                template: new sap.ui.core.Item({
                  key: "{mainModel>Bwtar}",
                  text: "{mainModel>Bwtar}",
                }),
              });
              that.oMainModel.refresh();
              debugger;
            },
            error: function(cc, vv) {
              sap.ui.core.BusyIndicator.hide(0);
              MessageBox.error("An error has occured.");
              debugger;
            },
          });
        },

        _fillValuationType: function(path) {

          let that = this;
          let matnr = this.oMainModel.getProperty(path + "Matnr");
          let plant = this.oMainModel.getProperty(path + "Plant");
          //let pathNumber = path.slice(17, 18);
          let pathNumber = path.split("/")[2];
          var oEntry = {
            Key: "",
            CallType: "R",
            ReservationImValTypeSet: [{
              Matnr: matnr,
              Bwkey: plant,
            }, ],
            ReservationExValTypeSet: [],
          };

          sap.ui.core.BusyIndicator.show(0);
          this.oDataModel.create("/GetListSet", oEntry, {
            success: function(odata, Response) {

              sap.ui.core.BusyIndicator.hide(0);
              var data = Response.data.ReservationExValTypeSet.results;
              that.oMainModel.setProperty(path + "ValiatonType", data);
              let ComboBox = that
                .getView()
                .byId("idListTable")
                .getItems()[pathNumber].getCells()[10];

              ComboBox.bindAggregation("items", {
                path: "mainModel>" + path + "ValiatonType",
                template: new sap.ui.core.Item({
                  key: "{mainModel>Bwtar}",
                  text: "{mainModel>Bwtar}",
                }),
              });
              that.oMainModel.refresh();
              debugger;
            },
            error: function(cc, vv) {
              sap.ui.core.BusyIndicator.hide(0);
              MessageBox.error("An error has occured.");
              debugger;
            },
          });
        },
        onSelectSuggestionMat: function(oEvent) {
          let oObject = oEvent
            .getParameters()
            .selectedRow.oBindingContexts.mainModel.getObject();
          // Token instance
          var defToken = new sap.m.Token({
            text: oObject.Ddtext,
            key: oObject.DdTextId,
          });
          // Add created token to the Mat field
          this._MaterialMultiInput.addToken(defToken);
        },

        onSelectSuggestionPlant: function(oEvent) {
          let oObject = oEvent
            .getParameters()
            .selectedRow.oBindingContexts.mainModel.getObject();
          // Token instance
          var defToken = new sap.m.Token({
            text: oObject.Ddtext,
            key: oObject.DdTextId,
          });
          // Add created token to the Plant field
          this._PlantMultiInput.addToken(defToken);
        },

        onSelectSuggestionStorage: function(oEvent) {
          let oObject = oEvent
            .getParameters()
            .selectedRow.oBindingContexts.mainModel.getObject();
          // Token instance
          var defToken = new sap.m.Token({
            text: oObject.Ddtext,
            key: oObject.DdTextId,
          });
          // Add created token to the Plant field
          this._StorageMultiInput.addToken(defToken);
        },

        onSelectSuggestionRequester: function(oEvent) {
          debugger
          let oObject = oEvent
            .getParameters()
            .selectedRow.oBindingContexts.mainModel.getObject();
          // Token instance
          var defToken = new sap.m.Token({
            text: oObject.Ddtext,
            key: oObject.DdTextId,
          });
          // Add created token to the Plant field
          this._RequesterMultiInput.addToken(defToken);
        },
        /// 18.07.24-asayar
        onSelectSuggestionReservationNo: function(oEvent) {
          debugger
          let oObject = oEvent
            .getParameters()
            .selectedRow.oBindingContexts.mainModel.getObject();
          // Token instance
          var defToken = new sap.m.Token({
            text: oObject.Ddtext,
            key: oObject.DdTextId,
          });
          // Add created token to the Plant field
          this._ReservationNoMultiInput.addToken(defToken);
        },
        ///>

        onSelectSuggestionProject: function(oEvent) {
          let oObject = oEvent
            .getParameters()
            .selectedRow.oBindingContexts.mainModel.getObject();
          // Token instance
          var defToken = new sap.m.Token({
            text: oObject.Ddtext,
            key: oObject.DdTextId,
          });
          // Add created token to the Plant field
          this._ProjectMultiInput.addToken(defToken);
        },

        onSelectSuggestionDestPlant: function(oEvent) {
          let oObject = oEvent
            .getParameters()
            .selectedRow.oBindingContexts.mainModel.getObject();
          // Token instance
          var defToken = new sap.m.Token({
            text: oObject.Ddtext,
            key: oObject.DdTextId,
          });
          // Add created token to the Plant field
          this._DestPlantMultiInput.addToken(defToken);
        },
        rebindTable: function(oTemplate, sKeyboardMode) {
          this.oTable
            .bindItems({
              path: "mainModel>/ReservationData",
              template: oTemplate,
              templateShareable: true,
            })
            .setKeyboardMode(sKeyboardMode);
        },

        onInputMatValueHelpRequest: function(oEvent) {
          debugger;
        },

        onSearch: function() {
          var that = this;

          var selected = this.oMainModel.getProperty("/tableVisible");

          var oEntry = {
            Key: "",
            CallType: "R",
            ReservationType: selected.creating === true ? "1" : selected.document === true ? "2" : "3",
            YReservationAllower: "",
            ReservationDataSet: [],
            RangeForReservationMaterialSet: [],
          };

          oEntry.RangeForReservationWerksSet = this._setFilterRangeValues(
            this._PlantMultiInput.getTokens()
          );
          oEntry.RangeForReservationMaterialSet = this._setFilterRangeValues(
            this._MaterialMultiInput.getTokens()
          );

          oEntry.RangeForReservationLgortSet = this._setFilterRangeValues(
            this._StorageMultiInput.getTokens()
          );

          oEntry.RangeForReservationMatPspnrSet = this._setFilterRangeValues(
            this._ProjectMultiInput.getTokens()
          );

          oEntry.RangeForReservationUmlgoSet = this._setFilterRangeValues(
            this._DestStorageMultiInput.getTokens()
          );

          oEntry.RangeForReservationUmwrkSet = this._setFilterRangeValues(
            this._DestPlantMultiInput.getTokens()
          );

          debugger
          oEntry.RangeForReservationReqSet = this._setFilterRangeValues(
            this._RequesterMultiInput.getTokens()
          );
          // 19.07.24-asayar <
          oEntry.RangeForReservationNoSet = this._setFilterRangeValues(
            this._ReservationNoMultiInput.getTokens()
          );
          // >
          // 19.07.24-asayar <
          // oEntry.RangeForReservationRDateSet = [{
          //  Sign: "I",
          //  Option: "EQ",
          //  Low: this.oMainModel.getProperty("/FiltDate")
          // }];

          var oDatePicker = this.byId("DP1");
          var sDateValue = oDatePicker.getDateValue();
          if (sDateValue) {
            oEntry.RangeForReservationRDateSet = [{
              Sign: "I",
              Option: "EQ",
              Low: this.oMainModel.getProperty("/FiltDate")
            }];
          }

          // var oDatePicker = this.byId("DP1");
          // var sDateValue = oDatePicker.getDateValue();
          // if (sDateValue) {
          //  oEntry.RangeForReservationRDateSet = [{
          //    Sign: "I",
          //    Option: "EQ",
          //    // Low: sDateValue,
          //    Low: "20240704",
          //    High: null,
          //  }];
          // }

          // >

          sap.ui.core.BusyIndicator.show(0);
          this.oDataModel.create("/GetListSet", oEntry, {
            success: function(odata, Response) {
              sap.ui.core.BusyIndicator.hide(0);
              if (odata !== "" || odata !== undefined) {
                var data = Response.data.ReservationDataSet.results;
                for (var i in data) {
                  // data[i].Member2 = Response.data.YReservationAllower;
                  data[i].PostingDate = Response.data.YReservationDate;
                }
                //newApprover = Response.data.YReservationApprover;
                that.CreateData = structuredClone(data);
                that.OtherData = structuredClone(data);
                // 19.07.24-asayar <
                var sData = []
                data.forEach(function(item) {
                  if (item.RequestDate === "00000000") {
                    item.RequestDate = ""
                  }
                  sData.push(item)
                })
                that.oMainModel.setProperty("/ReservationData", sData);
                // >
                // that.oMainModel.setProperty("/ReservationData", data);
                that.oMainModel.refresh();
              }
            },
            error: function(cc, vv) {
              sap.ui.core.BusyIndicator.hide(0);
              MessageBox.error("An error has occured.");
            },
          });
        },

        _setFilterRangeValues: function(iTokens) {
          //  var iTokens = this._MaterialMultiInput.getTokens();
          return iTokens.map(function(oToken) {
            if (oToken.data("range")) {
              var oRange = oToken.data("range");
              return {
                Sign: oRange.exclude ? "E" : "I",
                Option: oRange.operation === "contains" ? "CP" : oRange.operation,
                Low: oRange.value1,
                High: oRange.value2,
              };
            } else {
              return {
                Sign: "I",
                Option: "EQ",
                Low: oToken.getKey(),
              };
            }
          });
        },

        onStorageValueHelpCancelPress: function(oEvent) {
          this._oVHD3.close();
        },

        onStorageValueHelpOkPress: function(oEvent) {
          var aTokens = oEvent.getParameter("tokens");
          this._StorageMultiInput.setTokens(aTokens);
          this._oVHD3.close();
        },

        onStorageValueHelpRequest: function(oEvent) {
          var that = this;
          this._oBasicSearchField = new SearchField();
          if (!this.pDialog3) {
            this.pDialog3 = this.loadFragment({
              name: "com.reservation.calik.kosovaapp1.view.searchHelps.StorageValueHelp",
            });
          }
          this.pDialog3.then(
            function(oDialog) {
              var oFilterBar = oDialog.getFilterBar();
              this._oVHD3 = oDialog;
              // Initialise the dialog with model only the first time. Then only open it
              if (this._bDialogInitialized3) {
                // Re-set the tokens from the input and update the table
                oDialog.setTokens([]);
                oDialog.setTokens(this._StorageMultiInput.getTokens());
                oDialog.update();
                oDialog.open();
                return;
              }
              this.getView().addDependent(oDialog);

              // Set key fields for filtering in the Define Conditions Tab
              oDialog.setRangeKeyFields([{
                label: "Storage",
                key: "DdTextId",
                type: "string",
                typeInstance: new TypeString({}, {
                  maxLength: 40,
                }),
              }, ]);

              // Set Basic Search for FilterBar
              oFilterBar.setFilterBarExpanded(false);
              oFilterBar.setBasicSearch(this._oBasicSearchField);

              // Trigger filter bar search when the basic search is fired
              this._oBasicSearchField.attachSearch(function() {
                oFilterBar.search();
              });

              oDialog.getTableAsync().then(
                function(oTable) {
                  oTable.setModel(that.oMainModel.getProperty("/STORAGE"));

                  //  For Desktop and tabled the default table is sap.ui.table.Table
                  if (oTable.bindRows) {
                    // Bind rows to the ODataModel and add columns
                    oTable.bindAggregation("rows", {
                      path: "mainModel>/STORAGE",
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new UIColumn({
                        label: "Storage Code",
                        template: "mainModel>DdTextId",
                      })
                    );
                    oTable.addColumn(
                      new UIColumn({
                        label: "Storage Location",
                        template: "mainModel>Ddtext",
                      })
                    );
                  }

                  // For Mobile the default table is sap.m.Table
                  if (oTable.bindItems) {
                    // Bind items to the ODataModel and add columns
                    oTable.bindAggregation("items", {
                      path: "mainModel>/STORAGE",
                      template: new ColumnListItem({
                        cells: [
                          new Label({
                            text: "{mainModel>DdTextId}"
                          }),
                          new Label({
                            text: "{mainModel>Ddtext}"
                          }),
                        ],
                      }),
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Storage Code"
                        }),
                      })
                    );
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Storage Location"
                        }),
                      })
                    );
                  }
                  oDialog.update();
                }.bind(this)
              );

              oDialog.setTokens(this._StorageMultiInput.getTokens());

              // set flag that the dialog is initialized
              this._bDialogInitialized3 = true;
              oDialog.open();
            }.bind(this)
          );
        },

        onDestStorageValueHelpCancelPress: function(oEvent) {
          this._oVHD6.close();
        },

        onDestStorageValueHelpOkPress: function(oEvent) {
          var aTokens = oEvent.getParameter("tokens");
          this._DestStorageMultiInput.setTokens(aTokens);
          this._oVHD6.close();
        },

        onDestStorageValueHelpRequest: function(oEvent) {
          var that = this;
          this._oBasicSearchField = new SearchField();
          if (!this.pDialog6) {
            this.pDialog6 = this.loadFragment({
              name: "com.reservation.calik.kosovaapp1.view.searchHelps.DestStorageValueHelp",
            });
          }
          this.pDialog6.then(
            function(oDialog) {
              var oFilterBar = oDialog.getFilterBar();
              this._oVHD6 = oDialog;
              // Initialise the dialog with model only the first time. Then only open it
              if (this._bDialogInitialized6) {
                // Re-set the tokens from the input and update the table
                oDialog.setTokens([]);
                oDialog.setTokens(this._DestStorageMultiInput.getTokens());
                oDialog.update();
                oDialog.open();
                return;
              }
              this.getView().addDependent(oDialog);

              // Set key fields for filtering in the Define Conditions Tab
              oDialog.setRangeKeyFields([{
                label: "Storage",
                key: "DdTextId",
                type: "string",
                typeInstance: new TypeString({}, {
                  maxLength: 40,
                }),
              }, ]);

              // Set Basic Search for FilterBar
              oFilterBar.setFilterBarExpanded(false);
              oFilterBar.setBasicSearch(this._oBasicSearchField);

              // Trigger filter bar search when the basic search is fired
              this._oBasicSearchField.attachSearch(function() {
                oFilterBar.search();
              });

              oDialog.getTableAsync().then(
                function(oTable) {
                  oTable.setModel(that.oMainModel.getProperty("/STORAGE"));

                  //  For Desktop and tabled the default table is sap.ui.table.Table
                  if (oTable.bindRows) {
                    // Bind rows to the ODataModel and add columns
                    oTable.bindAggregation("rows", {
                      path: "mainModel>/STORAGE",
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new UIColumn({
                        label: "Destination Storage Code",
                        template: "mainModel>DdTextId",
                      })
                    );
                    oTable.addColumn(
                      new UIColumn({
                        label: "Destination Storage Location",
                        template: "mainModel>Ddtext",
                      })
                    );
                  }

                  // For Mobile the default table is sap.m.Table
                  if (oTable.bindItems) {
                    // Bind items to the ODataModel and add columns
                    oTable.bindAggregation("items", {
                      path: "mainModel>/STORAGE",
                      template: new ColumnListItem({
                        cells: [
                          new Label({
                            text: "{mainModel>DdTextId}"
                          }),
                          new Label({
                            text: "{mainModel>Ddtext}"
                          }),
                        ],
                      }),
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Destination Storage Code"
                        }),
                      })
                    );
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Destination Storage Location",
                        }),
                      })
                    );
                  }
                  oDialog.update();
                }.bind(this)
              );

              oDialog.setTokens(this._DestStorageMultiInput.getTokens());

              // set flag that the dialog is initialized
              this._bDialogInitialized6 = true;
              oDialog.open();
            }.bind(this)
          );
        },

        onRequesterValueHelpCancelPress: function(oEvent) {
          this._oVHD7.close();
        },

        onRequesterValueHelpOkPress: function(oEvent) {
          var aTokens = oEvent.getParameter("tokens");
          this._RequesterMultiInput.setTokens(aTokens);
          this._oVHD7.close();
        },

        onRequesterValueHelpRequest: function(oEvent) {
          var that = this;
          this._oBasicSearchField = new SearchField();
          if (!this.pDialog7) {
            this.pDialog7 = this.loadFragment({
              name: "com.reservation.calik.kosovaapp1.view.searchHelps.RequesterValueHelp",
            });
          }
          this.pDialog7.then(
            function(oDialog) {
              var oFilterBar = oDialog.getFilterBar();
              this._oVHD7 = oDialog;
              // Initialise the dialog with model only the first time. Then only open it
              if (this._bDialogInitialized7) {
                // Re-set the tokens from the input and update the table
                oDialog.setTokens([]);
                oDialog.setTokens(this._RequesterMultiInput.getTokens());
                oDialog.update();
                oDialog.open();
                return;
              }
              this.getView().addDependent(oDialog);

              // Set key fields for filtering in the Define Conditions Tab
              oDialog.setRangeKeyFields([{
                label: "Storage",
                key: "DdTextId",
                type: "string",
                typeInstance: new TypeString({}, {
                  maxLength: 40,
                }),
              }, ]);

              // Set Basic Search for FilterBar
              oFilterBar.setFilterBarExpanded(false);
              oFilterBar.setBasicSearch(this._oBasicSearchField);

              // Trigger filter bar search when the basic search is fired
              this._oBasicSearchField.attachSearch(function() {
                oFilterBar.search();
              });

              oDialog.getTableAsync().then(
                function(oTable) {
                  oTable.setModel(that.oMainModel.getProperty("/REQUESTER"));

                  //  For Desktop and tabled the default table is sap.ui.table.Table
                  if (oTable.bindRows) {
                    // Bind rows to the ODataModel and add columns
                    oTable.bindAggregation("rows", {
                      path: "mainModel>/REQUESTER",
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new UIColumn({
                        label: "Requester",
                        template: "mainModel>DdTextId",
                      })
                    );
                    oTable.addColumn(
                      new UIColumn({
                        label: "Requester Name",
                        template: "mainModel>Ddtext",
                      })
                    );
                  }

                  // For Mobile the default table is sap.m.Table
                  if (oTable.bindItems) {
                    // Bind items to the ODataModel and add columns
                    oTable.bindAggregation("items", {
                      path: "mainModel>/REQUESTER",
                      template: new ColumnListItem({
                        cells: [
                          new Label({
                            text: "{mainModel>DdTextId}"
                          }),
                          new Label({
                            text: "{mainModel>Ddtext}"
                          }),
                        ],
                      }),
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Requester"
                        }),
                      })
                    );
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Requester Name",
                        }),
                      })
                    );
                  }
                  oDialog.update();
                }.bind(this)
              );

              oDialog.setTokens(this._RequesterMultiInput.getTokens());

              // set flag that the dialog is initialized
              this._bDialogInitialized7 = true;
              oDialog.open();
            }.bind(this)
          );
        },
        //// 18.07.24-asayar
        onReservationNoValueHelpCancelPress: function(oEvent) {
          this._oVHD8.close();
        },

        onReservationNoValueHelpOkPress: function(oEvent) {
          var aTokens = oEvent.getParameter("tokens");
          this._ReservationNoMultiInput.setTokens(aTokens);
          this._oVHD8.close();
        },

        onReservationNoValueHelpRequest: function(oEvent) {
          var that = this;
          this._oBasicSearchField = new SearchField();
          if (!this.pDialog8) {
            this.pDialog8 = this.loadFragment({
              name: "com.reservation.calik.kosovaapp1.view.searchHelps.ReservationNoValueHelp",
            });
          }
          this.pDialog8.then(
            function(oDialog) {
              var oFilterBar = oDialog.getFilterBar();
              this._oVHD8 = oDialog;
              // Initialise the dialog with model only the first time. Then only open it
              if (this._bDialogInitialized8) {
                // Re-set the tokens from the input and update the table
                oDialog.setTokens([]);
                oDialog.setTokens(this._ReservationNoMultiInput.getTokens());
                oDialog.update();
                oDialog.open();
                return;
              }
              this.getView().addDependent(oDialog);

              // Set key fields for filtering in the Define Conditions Tab
              oDialog.setRangeKeyFields([{
                label: "Storage",
                key: "DdTextId",
                type: "string",
                typeInstance: new TypeString({}, {
                  maxLength: 40,
                }),
              }, ]);

              // Set Basic Search for FilterBar
              oFilterBar.setFilterBarExpanded(false);
              oFilterBar.setBasicSearch(this._oBasicSearchField);

              // Trigger filter bar search when the basic search is fired
              this._oBasicSearchField.attachSearch(function() {
                oFilterBar.search();
              });

              oDialog.getTableAsync().then(
                function(oTable) {
                  oTable.setModel(that.oMainModel.getProperty("/RESNO"));

                  //  For Desktop and tabled the default table is sap.ui.table.Table
                  if (oTable.bindRows) {
                    // Bind rows to the ODataModel and add columns
                    oTable.bindAggregation("rows", {
                      path: "mainModel>/RESNO",
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new UIColumn({
                        label: "Reservation No",
                        template: "mainModel>DdTextId",
                      })
                    );
                    oTable.addColumn(
                      new UIColumn({
                        label: "Reservation No",
                        template: "mainModel>Ddtext",
                      })
                    );
                  }

                  // For Mobile the default table is sap.m.Table
                  if (oTable.bindItems) {
                    // Bind items to the ODataModel and add columns
                    oTable.bindAggregation("items", {
                      path: "mainModel>/RESNO",
                      template: new ColumnListItem({
                        cells: [
                          new Label({
                            text: "{mainModel>DdTextId}"
                          }),
                          new Label({
                            text: "{mainModel>Ddtext}"
                          }),
                        ],
                      }),
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Reservation No"
                        }),
                      })
                    );
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Reservation No",
                        }),
                      })
                    );
                  }
                  oDialog.update();
                }.bind(this)
              );

              oDialog.setTokens(this._ReservationNoMultiInput.getTokens());

              // set flag that the dialog is initialized
              this._bDialogInitialized8 = true;
              oDialog.open();
            }.bind(this)
          );
        },

        ///
        onPlantValueHelpCancelPress: function(oEvent) {
          this._oVHD2.close();
        },

        onPlantValueHelpOkPress: function(oEvent) {
          var aTokens = oEvent.getParameter("tokens");
          this._PlantMultiInput.setTokens(aTokens);
          this._oVHD2.close();
        },

        onPlantValueHelpRequest: function(oEvent) {
          var that = this;
          this._oBasicSearchField = new SearchField();
          if (!this.pDialog2) {
            this.pDialog2 = this.loadFragment({
              name: "com.reservation.calik.kosovaapp1.view.searchHelps.PlantValueHelp",
            });
          }
          this.pDialog2.then(
            function(oDialog) {
              var oFilterBar = oDialog.getFilterBar();
              this._oVHD2 = oDialog;
              // Initialise the dialog with model only the first time. Then only open it
              if (this._bDialogInitialized2) {
                // Re-set the tokens from the input and update the table
                oDialog.setTokens([]);
                oDialog.setTokens(this._PlantMultiInput.getTokens());
                oDialog.update();
                oDialog.open();
                return;
              }
              this.getView().addDependent(oDialog);

              // Set key fields for filtering in the Define Conditions Tab
              oDialog.setRangeKeyFields([{
                label: "Plant",
                key: "DdTextId",
                type: "string",
                typeInstance: new TypeString({}, {
                  maxLength: 40,
                }),
              }, ]);

              // Set Basic Search for FilterBar
              oFilterBar.setFilterBarExpanded(false);
              oFilterBar.setBasicSearch(this._oBasicSearchField);

              // Trigger filter bar search when the basic search is fired
              this._oBasicSearchField.attachSearch(function() {
                oFilterBar.search();
              });

              oDialog.getTableAsync().then(
                function(oTable) {
                  oTable.setModel(that.oMainModel.getProperty("/PLANT"));

                  //  For Desktop and tabled the default table is sap.ui.table.Table
                  if (oTable.bindRows) {
                    // Bind rows to the ODataModel and add columns
                    oTable.bindAggregation("rows", {
                      path: "mainModel>/PLANT",
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new UIColumn({
                        label: "Plant Code",
                        template: "mainModel>DdTextId",
                      })
                    );
                    oTable.addColumn(
                      new UIColumn({
                        label: "Plant Name",
                        template: "mainModel>Ddtext",
                      })
                    );
                  }

                  // For Mobile the default table is sap.m.Table
                  if (oTable.bindItems) {
                    // Bind items to the ODataModel and add columns
                    oTable.bindAggregation("items", {
                      path: "mainModel>/PLANT",
                      template: new ColumnListItem({
                        cells: [
                          new Label({
                            text: "{mainModel>DdTextId}"
                          }),
                          new Label({
                            text: "{mainModel>Ddtext}"
                          }),
                        ],
                      }),
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Plant Code"
                        })
                      })
                    );
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Plant Name"
                        })
                      })
                    );
                  }
                  oDialog.update();
                }.bind(this)
              );

              oDialog.setTokens(this._PlantMultiInput.getTokens());

              // set flag that the dialog is initialized
              this._bDialogInitialized2 = true;
              oDialog.open();
            }.bind(this)
          );
        },

        onDestPlantValueHelpCancelPress: function(oEvent) {
          this._oVHD5.close();
        },

        onDestPlantValueHelpOkPress: function(oEvent) {
          var aTokens = oEvent.getParameter("tokens");
          this._DestPlantMultiInput.setTokens(aTokens);
          this._oVHD5.close();
        },

        onDestPlantValueHelpRequest: function(oEvent) {
          var that = this;
          this._oBasicSearchField = new SearchField();
          if (!this.pDialog5) {
            this.pDialog5 = this.loadFragment({
              name: "com.reservation.calik.kosovaapp1.view.searchHelps.DestPlantValueHelp",
            });
          }
          this.pDialog5.then(
            function(oDialog) {
              var oFilterBar = oDialog.getFilterBar();
              this._oVHD5 = oDialog;
              // Initialise the dialog with model only the first time. Then only open it
              if (this._bDialogInitialized5) {
                // Re-set the tokens from the input and update the table
                oDialog.setTokens([]);
                oDialog.setTokens(this._DestPlantMultiInput.getTokens());
                oDialog.update();
                oDialog.open();
                return;
              }
              this.getView().addDependent(oDialog);

              // Set key fields for filtering in the Define Conditions Tab
              oDialog.setRangeKeyFields([{
                label: "Destination Plant",
                key: "DdTextId",
                type: "string",
                typeInstance: new TypeString({}, {
                  maxLength: 40,
                }),
              }, ]);

              // Set Basic Search for FilterBar
              oFilterBar.setFilterBarExpanded(false);
              oFilterBar.setBasicSearch(this._oBasicSearchField);

              // Trigger filter bar search when the basic search is fired
              this._oBasicSearchField.attachSearch(function() {
                oFilterBar.search();
              });

              oDialog.getTableAsync().then(
                function(oTable) {
                  oTable.setModel(that.oMainModel.getProperty("/PLANT"));

                  //  For Desktop and tabled the default table is sap.ui.table.Table
                  if (oTable.bindRows) {
                    // Bind rows to the ODataModel and add columns
                    oTable.bindAggregation("rows", {
                      path: "mainModel>/PLANT",
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new UIColumn({
                        label: "Destination Plant Code",
                        template: "mainModel>DdTextId",
                      })
                    );
                    oTable.addColumn(
                      new UIColumn({
                        label: "Destination Plant Name",
                        template: "mainModel>Ddtext",
                      })
                    );
                  }

                  // For Mobile the default table is sap.m.Table
                  if (oTable.bindItems) {
                    // Bind items to the ODataModel and add columns
                    oTable.bindAggregation("items", {
                      path: "mainModel>/PLANT",
                      template: new ColumnListItem({
                        cells: [
                          new Label({
                            text: "{mainModel>DdTextId}"
                          }),
                          new Label({
                            text: "{mainModel>Ddtext}"
                          }),
                        ],
                      }),
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Destination Plant Code"
                        }),
                      })
                    );
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Destination Plant Name"
                        }),
                      })
                    );
                  }
                  oDialog.update();
                }.bind(this)
              );

              oDialog.setTokens(this._DestPlantMultiInput.getTokens());

              // set flag that the dialog is initialized
              this._bDialogInitialized5 = true;
              oDialog.open();
            }.bind(this)
          );
        },

        onMaterialFilterBarSearch: function(oEvent) {
          // var sSearchQuery = this._oBasicSearchField.getValue(),
          //   aSelectionSet = oEvent.getParameter("selectionSet");

          var sSearchQuery = oEvent.getSource().getContent()[0].getContent()[1].getProperty("value"),
            aSelectionSet = oEvent.getParameter("selectionSet");

          var aFilters = aSelectionSet.reduce(function(aResult, oControl) {
            if (oControl.getValue()) {
              aResult.push(
                new Filter({
                  path: oControl.getName(),
                  operator: FilterOperator.Contains,
                  value1: oControl.getValue(),
                })
              );
            }

            return aResult;
          }, []);

          aFilters.push(
            new Filter({
              filters: [
                new Filter({
                  path: "DdTextId",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
                new Filter({
                  path: "Ddtext",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
              ],
              and: false,
            })
          );

          this._filterTable(
            new Filter({
              filters: aFilters,
              and: true,
            }),
            this._oVHD
          );
        },

        onPlantFilterBarSearch: function(oEvent) {
          // var sSearchQuery = this._oBasicSearchField.getValue(),
          //   aSelectionSet = oEvent.getParameter("selectionSet");

          var sSearchQuery = oEvent.getSource().getContent()[0].getContent()[1].getProperty("value"),
            aSelectionSet = oEvent.getParameter("selectionSet");

          var aFilters = aSelectionSet.reduce(function(aResult, oControl) {
            if (oControl.getValue()) {
              aResult.push(
                new Filter({
                  path: oControl.getName(),
                  operator: FilterOperator.Contains,
                  value1: oControl.getValue(),
                })
              );
            }

            return aResult;
          }, []);

          aFilters.push(
            new Filter({
              filters: [
                new Filter({
                  path: "DdTextId",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
                new Filter({
                  path: "Ddtext",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
              ],
              and: false,
            })
          );

          this._filterTable(
            new Filter({
              filters: aFilters,
              and: true,
            }),
            this._oVHD2
          );
        },

        onStorageFilterBarSearch: function(oEvent) {
          // var sSearchQuery = this._oBasicSearchField.getValue(),
          //   aSelectionSet = oEvent.getParameter("selectionSet");
          var sSearchQuery = oEvent.getSource().getContent()[0].getContent()[1].getProperty("value"),
            aSelectionSet = oEvent.getParameter("selectionSet");

          var aFilters = aSelectionSet.reduce(function(aResult, oControl) {
            if (oControl.getValue()) {
              aResult.push(
                new Filter({
                  path: oControl.getName(),
                  operator: FilterOperator.Contains,
                  value1: oControl.getValue(),
                })
              );
            }

            return aResult;
          }, []);

          aFilters.push(
            new Filter({
              filters: [
                new Filter({
                  path: "DdTextId",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
                new Filter({
                  path: "Ddtext",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
              ],
              and: false,
            })
          );

          this._filterTable(
            new Filter({
              filters: aFilters,
              and: true,
            }),
            this._oVHD3
          );
        },

        onProjectFilterBarSearch: function(oEvent) {
          // var sSearchQuery = this._oBasicSearchField.getValue(),
          //   aSelectionSet = oEvent.getParameter("selectionSet");
          var sSearchQuery = oEvent.getSource().getContent()[0].getContent()[1].getProperty("value"),
            aSelectionSet = oEvent.getParameter("selectionSet");

          var aFilters = aSelectionSet.reduce(function(aResult, oControl) {
            if (oControl.getValue()) {
              aResult.push(
                new Filter({
                  path: oControl.getName(),
                  operator: FilterOperator.Contains,
                  value1: oControl.getValue(),
                })
              );
            }

            return aResult;
          }, []);

          aFilters.push(
            new Filter({
              filters: [
                new Filter({
                  path: "DdTextId",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
                new Filter({
                  path: "Ddtext",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
              ],
              and: false,
            })
          );

          this._filterTable(
            new Filter({
              filters: aFilters,
              and: true,
            }),
            this._oVHD4
          );
        },

        onDestPlantFilterBarSearch: function(oEvent) {
          // var sSearchQuery = this._oBasicSearchField.getValue(),
          //   aSelectionSet = oEvent.getParameter("selectionSet");

          var sSearchQuery = oEvent.getSource().getContent()[0].getContent()[1].getProperty("value"),
            aSelectionSet = oEvent.getParameter("selectionSet");

          var aFilters = aSelectionSet.reduce(function(aResult, oControl) {
            if (oControl.getValue()) {
              aResult.push(
                new Filter({
                  path: oControl.getName(),
                  operator: FilterOperator.Contains,
                  value1: oControl.getValue(),
                })
              );
            }

            return aResult;
          }, []);

          aFilters.push(
            new Filter({
              filters: [
                new Filter({
                  path: "DdTextId",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
                new Filter({
                  path: "Ddtext",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
              ],
              and: false,
            })
          );

          this._filterTable(
            new Filter({
              filters: aFilters,
              and: true,
            }),
            this._oVHD5
          );
        },

        onRequesterFilterBarSearch: function(oEvent) {
          // var sSearchQuery = this._oBasicSearchField.getValue(),
          //   aSelectionSet = oEvent.getParameter("selectionSet");

          var sSearchQuery = oEvent.getSource().getContent()[0].getContent()[1].getProperty("value"),
            aSelectionSet = oEvent.getParameter("selectionSet");

          var aFilters = aSelectionSet.reduce(function(aResult, oControl) {
            if (oControl.getValue()) {
              aResult.push(
                new Filter({
                  path: oControl.getName(),
                  operator: FilterOperator.Contains,
                  value1: oControl.getValue(),
                })
              );
            }

            return aResult;
          }, []);

          aFilters.push(
            new Filter({
              filters: [
                new Filter({
                  path: "DdTextId",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
                new Filter({
                  path: "Ddtext",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
              ],
              and: false,
            })
          );

          this._filterTable(
            new Filter({
              filters: aFilters,
              and: true,
            }),
            this._oVHD7
          );
        },

        ////19.07.24-asayar <

        onReservationFilterBarSearch: function(oEvent) {
          // var sSearchQuery = this._oBasicSearchField.getValue(),
          //   aSelectionSet = oEvent.getParameter("selectionSet");

          var sSearchQuery = oEvent.getSource().getContent()[0].getContent()[1].getProperty("value"),
            aSelectionSet = oEvent.getParameter("selectionSet");

          var aFilters = aSelectionSet.reduce(function(aResult, oControl) {
            if (oControl.getValue()) {
              aResult.push(
                new Filter({
                  path: oControl.getName(),
                  operator: FilterOperator.Contains,
                  value1: oControl.getValue(),
                })
              );
            }

            return aResult;
          }, []);

          aFilters.push(
            new Filter({
              filters: [
                new Filter({
                  path: "DdTextId",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
                new Filter({
                  path: "Ddtext",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
              ],
              and: false,
            })
          );

          this._filterTable(
            new Filter({
              filters: aFilters,
              and: true,
            }),
            this._oVHD8
          );
        },
        ///>
        onDestStorageFilterBarSearch: function(oEvent) {
          // var sSearchQuery = this._oBasicSearchField.getValue(),
          //   aSelectionSet = oEvent.getParameter("selectionSet");
          var sSearchQuery = oEvent.getSource().getContent()[0].getContent()[1].getProperty("value"),
            aSelectionSet = oEvent.getParameter("selectionSet");

          var aFilters = aSelectionSet.reduce(function(aResult, oControl) {
            if (oControl.getValue()) {
              aResult.push(
                new Filter({
                  path: oControl.getName(),
                  operator: FilterOperator.Contains,
                  value1: oControl.getValue(),
                })
              );
            }

            return aResult;
          }, []);

          aFilters.push(
            new Filter({
              filters: [
                new Filter({
                  path: "DdTextId",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
                new Filter({
                  path: "Ddtext",
                  operator: FilterOperator.Contains,
                  value1: sSearchQuery,
                }),
              ],
              and: false,
            })
          );

          this._filterTable(
            new Filter({
              filters: aFilters,
              and: true,
            }),
            this._oVHD6
          );
        },

        _filterTable: function(oFilter, VHD) {
          var oVHD = VHD;

          oVHD.getTableAsync().then(function(oTable) {
            if (oTable.bindRows) {
              oTable.getBinding("rows").filter(oFilter);
            }
            if (oTable.bindItems) {
              oTable.getBinding("items").filter(oFilter);
            }

            // This method must be called after binding update of the table.
            oVHD.update();
          });
        },

        onMaterialValueHelpCancelPress: function(oEvent) {
          this._oVHD.close();
        },

        onMaterialValueHelpOkPress: function(oEvent) {
          var aTokens = oEvent.getParameter("tokens");
          this._MaterialMultiInput.setTokens(aTokens);
          this._oVHD.close();
        },

        _initializeFilters: function() {
          var MaterialMultiInput,
            PlantMultiInput,
            StorageMultiInput,
            ProjectMultiInput,
            DestinationMultiInput,
            DestStorageMultiInput,
            RequesterMultiInput,
            ReservationNoMultiInput;
          // Value Help Dialog standard use case with filter bar without filter suggestions
          MaterialMultiInput = this.byId("idMaterialInput");
          this._MaterialMultiInput = MaterialMultiInput;
          PlantMultiInput = this.byId("idPlantInput");
          this._PlantMultiInput = PlantMultiInput;
          StorageMultiInput = this.byId("idStorageInput");
          this._StorageMultiInput = StorageMultiInput;

          ProjectMultiInput = this.byId("idProjectInput");
          this._ProjectMultiInput = ProjectMultiInput;

          DestinationMultiInput = this.byId("idDestinationInput");
          this._DestPlantMultiInput = DestinationMultiInput;

          DestStorageMultiInput = this.byId("idDestinationStorageInput");
          this._DestStorageMultiInput = DestStorageMultiInput;

          RequesterMultiInput = this.byId("idRequesterInput");
          this._RequesterMultiInput = RequesterMultiInput;
          ReservationNoMultiInput = this.byId("idReservationNoInput");; // 18.07.24-asayar
          this._ReservationNoMultiInput = ReservationNoMultiInput; // 18.07.24-asayar
        },

        onMaterialValueHelpRequest: function(oEvent) {
          var that = this;
          this._oBasicSearchField = new SearchField();
          if (!this.pDialog) {
            this.pDialog = this.loadFragment({
              name: "com.reservation.calik.kosovaapp1.view.searchHelps.MaterialValueHelp",
            });
          }
          this.pDialog.then(
            function(oDialog) {
              var oFilterBar = oDialog.getFilterBar();
              this._oVHD = oDialog;
              // Initialise the dialog with model only the first time. Then only open it
              if (this._bDialogInitialized) {
                // Re-set the tokens from the input and update the table
                oDialog.setTokens([]);
                oDialog.setTokens(this._MaterialMultiInput.getTokens());
                oDialog.update();
                oDialog.open();
                return;
              }
              this.getView().addDependent(oDialog);

              // Set key fields for filtering in the Define Conditions Tab
              oDialog.setRangeKeyFields([{
                label: "Material",
                key: "DdTextId",
                type: "string",
                typeInstance: new TypeString({}, {
                  maxLength: 40,
                }),
              }, ]);

              // Set Basic Search for FilterBar
              oFilterBar.setFilterBarExpanded(false);
              oFilterBar.setBasicSearch(this._oBasicSearchField);

              // Trigger filter bar search when the basic search is fired
              this._oBasicSearchField.attachSearch(function() {
                oFilterBar.search();
              });

              oDialog.getTableAsync().then(
                function(oTable) {
                  var matModel = new JSONModel(
                    that.oMainModel.getProperty("/MATNR")
                  );
                  oTable.setModel(matModel);

                  //    For Desktop and tabled the default table is sap.ui.table.Table
                  if (oTable.bindRows) {
                    // Bind rows to the ODataModel and add columns
                    oTable.bindAggregation("rows", {
                      path: "mainModel>/MATNR",
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new UIColumn({
                        label: "Product Code",
                        template: "mainModel>DdTextId",
                      })
                    );
                    oTable.addColumn(
                      new UIColumn({
                        label: "Product Name",
                        template: "mainModel>Ddtext",
                      })
                    );
                  }

                  //  For Mobile the default table is sap.m.Table
                  if (oTable.bindItems) {
                    // Bind items to the ODataModel and add columns
                    oTable.bindAggregation("items", {
                      path: "mainModel>/MATNR",
                      template: new ColumnListItem({
                        cells: [
                          new Label({
                            text: "{mainModel>DdTextId}"
                          }),
                          new Label({
                            text: "{mainModel>Ddtext}"
                          }),
                        ],
                      }),
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Product Code"
                        }),
                      })
                    );
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Product Name"
                        }),
                      })
                    );
                  }
                  oDialog.update();
                }.bind(this)
              );

              oDialog.setTokens(this._MaterialMultiInput.getTokens());

              // set flag that the dialog is initialized
              this._bDialogInitialized = true;
              oDialog.open();
            }.bind(this)
          );
        },

        onProjectValueHelpCancelPress: function(oEvent) {
          this._oVHD4.close();
        },

        onProjectValueHelpOkPress: function(oEvent) {
          var aTokens = oEvent.getParameter("tokens");
          this._ProjectMultiInput.setTokens(aTokens);
          this._oVHD4.close();
        },

        onProjectValueHelpRequest: function(oEvent) {
          var that = this;
          this._oBasicSearchField = new SearchField();
          if (!this.pDialog4) {
            this.pDialog4 = this.loadFragment({
              name: "com.reservation.calik.kosovaapp1.view.searchHelps.ProjectValueHelp",
            });
          }
          this.pDialog4.then(
            function(oDialog) {
              var oFilterBar = oDialog.getFilterBar();
              this._oVHD4 = oDialog;
              // Initialise the dialog with model only the first time. Then only open it
              if (this._bDialogInitialized4) {
                // Re-set the tokens from the input and update the table
                oDialog.setTokens([]);
                oDialog.setTokens(this._ProjectMultiInput.getTokens());
                oDialog.update();
                oDialog.open();
                return;
              }
              this.getView().addDependent(oDialog);

              // Set key fields for filtering in the Define Conditions Tab
              oDialog.setRangeKeyFields([{
                label: "Project",
                key: "DdTextId",
                type: "string",
                typeInstance: new TypeString({}, {
                  maxLength: 40,
                }),
              }, ]);

              // Set Basic Search for FilterBar
              oFilterBar.setFilterBarExpanded(false);
              oFilterBar.setBasicSearch(this._oBasicSearchField);

              // Trigger filter bar search when the basic search is fired
              this._oBasicSearchField.attachSearch(function() {
                oFilterBar.search();
              });

              oDialog.getTableAsync().then(
                function(oTable) {
                  var matModel = new JSONModel(
                    that.oMainModel.getProperty("/PROJECT")
                  );
                  oTable.setModel(matModel);

                  //    For Desktop and tabled the default table is sap.ui.table.Table
                  if (oTable.bindRows) {
                    // Bind rows to the ODataModel and add columns
                    oTable.bindAggregation("rows", {
                      path: "mainModel>/PROJECT",
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new UIColumn({
                        label: "Project Code",
                        template: "mainModel>DdTextId",
                      })
                    );
                    oTable.addColumn(
                      new UIColumn({
                        label: "Project Name",
                        template: "mainModel>Ddtext",
                      })
                    );
                  }

                  //  For Mobile the default table is sap.m.Table
                  if (oTable.bindItems) {
                    // Bind items to the ODataModel and add columns
                    oTable.bindAggregation("items", {
                      path: "mainModel>/PROJECT",
                      template: new ColumnListItem({
                        cells: [
                          new Label({
                            text: "{mainModel>DdTextId}"
                          }),
                          new Label({
                            text: "{mainModel>Ddtext}"
                          }),
                        ],
                      }),
                      events: {
                        dataReceived: function() {
                          oDialog.update();
                        },
                      },
                    });
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Project Code"
                        }),
                      })
                    );
                    oTable.addColumn(
                      new MColumn({
                        header: new Label({
                          text: "Project Name"
                        }),
                      })
                    );
                  }
                  oDialog.update();
                }.bind(this)
              );

              oDialog.setTokens(this._ProjectMultiInput.getTokens());

              // set flag that the dialog is initialized
              this._bDialogInitialized4 = true;
              oDialog.open();
            }.bind(this)
          );
        },

        onSelectRadioButton: function(oEvent) {
          var that = this;
          var selected = oEvent.getSource().getSelectedButton(),
            text = selected.getText();

          if (text === "Creating / Changing Approval Document") {
            this.rebindTable(this.oEditableTemplate, "Edit");

            // this.oMainModel.setProperty("/ReservationData", that.CreateData);
            this.oMainModel.setProperty("/ReservationData", []);

            this.oMainModel.setProperty("/tableVisible", {
              creating: true,
              document: false,
              posting: false,
              headerText: text,
            });

            this.oMainModel.refresh();
          } else if (text === "Document Approving") {
            this.rebindTable(this.oDocumentTemplate, "Navigation");

            // this.oMainModel.setProperty("/ReservationData", that.OtherData);
            this.oMainModel.setProperty("/ReservationData", []);

            this.oMainModel.setProperty("/tableVisible", {
              creating: false,
              document: true,
              posting: false,
              headerText: text,
            });

            this.oMainModel.refresh();
          } else if (text === "Posting Goods Movement") {
            this.rebindTable(this.oPostTemplate, "Navigation");

            // this.oMainModel.setProperty("/ReservationData", that.OtherData);
            this.oMainModel.setProperty("/ReservationData", []);

            this.oMainModel.setProperty("/tableVisible", {
              creating: false,
              document: false,
              posting: true,
              headerText: text,
            });
          }

          this.oMainModel.refresh();
        },
        handleAddButtonPressed: function() {
          debugger;

          var that = this;
          var oEntry = {
            CallType: "R",
            CreateReservation: "X",
            SearchHelpSet: []
          };

          this.oDataModel.create("/GetListSet", oEntry, {
            success: function(odata, Response) {
              if (odata !== "" || odata !== undefined) {
                if (Response.data.YReservationNo !== "" || Response.data.YReservationNo !== undefined) {
                  var resNo = Response.data.YReservationNo;

                  var oLineData = {
                    MovementType: "",
                    Matnr: "",
                    Plant: "",
                    MatPspnr: "",
                    //  Menge: "",  // Menge yerine RequestValue eklendi - 04.07.24-asayar
                    RequestValue: "",
                    DestinationPlant: "",
                    DestinationLgort: "",
                    Requester: "",
                    Member1: "",
                    Member2: "",
                    ReservationNo: resNo
                  };
                  var oLineArray = [oLineData];
                  //  this.CreateData.push(oLineData);
                  if (that.oMainModel.getProperty("/ReservationData")) {
                    that.oMainModel.getProperty("/ReservationData").push(oLineData);
                    that.oMainModel.refresh();
                  } else {
                    that.oMainModel.setProperty("/ReservationData", oLineArray);
                  }
                }

              }
            },
            error: function(cc, vv) {
              MessageBox.error("An error has occured.");
            },
          });

        },

        onDeleteSelectedRows: function(oEvent) {
          var _oTable = this.getView().byId("idListTable");
          var oTableData = _oTable.getModel("mainModel").getData();
          var aContexts = _oTable.getSelectedContexts();
          for (var i = aContexts.length - 1; i >= 0; i--) {
            var oThisObj = aContexts[i].getObject();
            var index = $.map(
              oTableData.ReservationData,
              function(obj, index) {
                if (obj === oThisObj) {
                  return index;
                }
              }
            );
            oTableData.ReservationData.splice(index, 1);
          }

          _oTable.getModel("mainModel").setData(oTableData);
          _oTable.removeSelections(true);
        },

        validateInput: function(selectedItemsContexts) {
          var that = this;

          let radioButtonModel = this.oMainModel.getProperty("/tableVisible");

          return new Promise(function(resolve, reject) {
            for (var k in selectedItemsContexts) {
              var oObject = selectedItemsContexts[k].getObject();
              var index = selectedItemsContexts[k].getPath().split("/")[2];
              var sPathProperty = that.oMainModel.getProperty(
                "/ReservationData/" + index + "/"
              );

              //check validation for creating
              if (radioButtonModel.creating) {
                sPathProperty.MovementTypeValueState =
                  oObject.MovementType === "" ? "Error" : "None";
                sPathProperty.MatnrValueState =
                  oObject.Matnr === "" ? "Error" : "None";
                sPathProperty.PlantValueState =
                  oObject.Plant === "" ? "Error" : "None";
                sPathProperty.LgortValueState =
                  oObject.Lgort === "" ? "Error" : "None";
                sPathProperty.RequesterValueState =
                  oObject.Requester === "" ? "Error" : "None";
                sPathProperty.Member1ValueState =
                  oObject.Member1 === "" ? "Error" : "None";
                // sPathProperty.UnitValueState =      // UnitValueState yerine RequestValueValueState eklendi - 04.07.24-asayar
                //  oObject.Menge === "" ? "Error" : "None";   // UnitValueState yerine RequestValueValueState eklendi - 04.07.24-asayar
                sPathProperty.RequestValueValueState =
                  oObject.RequestValue === "" ? "Error" : "None";

                var error = false;

                if (oObject.MovementType === "201") {
                  if (oObject.CostCenter === "" || oObject.CostCenter === undefined) {
                    sPathProperty.CostCenterValueState = "Error";

                    sPathProperty.ProjectValueState = "None";
                    //sPathProperty.AssetNoValueState = "None";
                    sPathProperty.DestinationLgortValueState = "None";
                    sPathProperty.DestinationPlantValueState = "None";
                    sPathProperty.TsCodeValueState = "None";
                    error = true;
                  } else {
                    sPathProperty.CostCenterValueState = "None";
                    sPathProperty.ProjectValueState = "None";
                    //sPathProperty.AssetNoValueState = "None";
                    sPathProperty.DestinationLgortValueState = "None";
                    sPathProperty.DestinationPlantValueState = "None";
                    sPathProperty.TsCodeValueState = "None";
                    error = false;
                  }

                } else if (oObject.MovementType === "221") {
                  if (oObject.MatPspnr === "00000000" || oObject.MatPspnr === undefined) {
                    sPathProperty.ProjectValueState = "Error";

                    sPathProperty.CostCenterValueState = "None";
                    //sPathProperty.AssetNoValueState = "None";
                    sPathProperty.DestinationLgortValueState = "None";
                    sPathProperty.DestinationPlantValueState = "None";
                    sPathProperty.TsCodeValueState = "None";
                    error = true;
                  } else {
                    sPathProperty.CostCenterValueState = "None";
                    sPathProperty.ProjectValueState = "None";
                    //sPathProperty.AssetNoValueState = "None";
                    sPathProperty.DestinationLgortValueState = "None";
                    sPathProperty.DestinationPlantValueState = "None";
                    sPathProperty.TsCodeValueState = "None";
                    error = false;
                  }

                }
                // else if (oObject.MovementType === "241") {
                //   if (oObject.AssetNo === "" || oObject.AssetNo === undefined) {
                //     //sPathProperty.AssetNoValueState = "Error";
                //     sPathProperty.CostCenterValueState = "None";
                //     sPathProperty.ProjectValueState = "None";
                //     sPathProperty.DestinationLgortValueState = "None";
                //     sPathProperty.DestinationPlantValueState = "None";
                //     error = true;
                //   } else {
                //     sPathProperty.CostCenterValueState = "None";
                //     sPathProperty.ProjectValueState = "None";
                //     //sPathProperty.AssetNoValueState = "None";
                //     sPathProperty.DestinationLgortValueState = "None";
                //     sPathProperty.DestinationPlantValueState = "None";
                //     error = false;
                //   }

                // }&nbsp;
                else if (oObject.MovementType === "311") {

                  if (oObject.DestinationLgort === "" || oObject.DestinationLgort === undefined) {
                    if (oObject.DestinationPlant !== "" || oObject.DestinationPlant !== undefined) {
                      sPathProperty.DestinationPlantValueState = "None";
                    }
                    sPathProperty.DestinationLgortValueState = "Error";
                    error = true;

                    sPathProperty.CostCenterValueState = "None";
                    sPathProperty.ProjectValueState = "None";
                    sPathProperty.TsCodeValueState = "None";
                    //sPathProperty.AssetNoValueState = "None";
                  }

                  if (oObject.DestinationPlant === "" || oObject.DestinationPlant === undefined) {
                    if (oObject.DestinationLgort !== "" || oObject.DestinationLgort !== undefined) {
                      sPathProperty.DestinationLgortValueState = "Error";
                    }
                    sPathProperty.DestinationPlantValueState = "Error";
                    error = true;

                    sPathProperty.CostCenterValueState = "None";
                    sPathProperty.ProjectValueState = "None";
                    sPathProperty.TsCodeValueState = "None";
                    //sPathProperty.AssetNoValueState = "None";
                  }

                  if ((oObject.DestinationPlant !== "") && (oObject.DestinationLgort !== "")) {
                    sPathProperty.CostCenterValueState = "None";
                    sPathProperty.ProjectValueState = "None";
                    //sPathProperty.AssetNoValueState = "None";
                    sPathProperty.DestinationLgortValueState = "None";
                    sPathProperty.DestinationPlantValueState = "None";
                    sPathProperty.TsCodeValueState = "None";
                    error = false;
                  }
                } else if (oObject.MovementType === "411") {
                  if (oObject.MatPspnr === "" || oObject.MatPspnr === undefined) {
                    //sPathProperty.AssetNoValueState = "Error";
                    sPathProperty.CostCenterValueState = "None";
                    sPathProperty.ProjectValueState = "Error";
                    sPathProperty.DestinationLgortValueState = "None";
                    sPathProperty.DestinationPlantValueState = "None";
                    sPathProperty.TsCodeValueState = "None";
                    error = true;
                  } else {
                    sPathProperty.CostCenterValueState = "None";
                    sPathProperty.ProjectValueState = "None";
                    //sPathProperty.AssetNoValueState = "None";
                    sPathProperty.DestinationLgortValueState = "None";
                    sPathProperty.DestinationPlantValueState = "None";
                    sPathProperty.TsCodeValueState = "None";
                    error = false;
                  }

                } else if (oObject.MovementType === "415") {
                  if (oObject.MatPspnr === "" || oObject.MatPspnr === undefined) {
                    //sPathProperty.AssetNoValueState = "Error";
                    sPathProperty.CostCenterValueState = "None";
                    sPathProperty.ProjectValueState = "Error";
                    sPathProperty.DestinationLgortValueState = "None";
                    sPathProperty.DestinationPlantValueState = "None";
                    sPathProperty.TsCodeValueState = "None";
                    error = true;
                  } else {
                    sPathProperty.CostCenterValueState = "None";
                    sPathProperty.ProjectValueState = "None";
                    //sPathProperty.AssetNoValueState = "None";
                    sPathProperty.DestinationLgortValueState = "None";
                    sPathProperty.DestinationPlantValueState = "None";
                    sPathProperty.TsCodeValueState = "None";
                    error = false;
                  }

                } else if (oObject.MovementType === "541") {
                  if (oObject.MatPspnr === "" || oObject.MatPspnr === undefined) {
                    //sPathProperty.AssetNoValueState = "Error";
                    sPathProperty.CostCenterValueState = "None";
                    sPathProperty.ProjectValueState = "None";
                    sPathProperty.DestinationLgortValueState = "None";
                    sPathProperty.DestinationPlantValueState = "None";
                    sPathProperty.TsCodeValueState = "None";
                    error = true;
                  } else {
                    sPathProperty.CostCenterValueState = "None";
                    sPathProperty.ProjectValueState = "None";
                    //sPathProperty.AssetNoValueState = "None";
                    sPathProperty.DestinationLgortValueState = "None";
                    sPathProperty.DestinationPlantValueState = "None";
                    sPathProperty.TsCodeValueState = "None";
                    error = false;
                  }

                  if (oObject.Location === "" || oObject.Location === undefined || oObject.TsCode === "" || oObject.TsCode === undefined) {
                    //sPathProperty.AssetNoValueState = "Error";
                    sPathProperty.CostCenterValueState = "None";
                    sPathProperty.ProjectValueState = "None";
                    sPathProperty.DestinationLgortValueState = "None";
                    sPathProperty.DestinationPlantValueState = "None";
                    sPathProperty.TsCodeValueState = "Error";
                    error = true;
                  } else {
                    sPathProperty.CostCenterValueState = "None";
                    sPathProperty.ProjectValueState = "None";
                    //sPathProperty.AssetNoValueState = "None";
                    sPathProperty.DestinationLgortValueState = "None";
                    sPathProperty.DestinationPlantValueState = "None";
                    sPathProperty.TsCodeValueState = "None";
                    error = false;
                  }

                }

                that.oMainModel.refresh();

                if (
                  oObject.Matnr === "" ||
                  oObject.Plant === "" ||
                  oObject.Lgort === "" ||
                  oObject.Requester === "" ||
                  //  oObject.Menge === "" ||  // Menge yerine RequestValue eklendi - 04.07.24-asayar
                  oObject.RequestValue === "" ||
                  oObject.MovementType === "" ||
                  oObject.Member1 === "" ||
                  error
                ) {
                  resolve(false);
                } else {
                  resolve(true);
                }

              }
              //check validation for post
              if (radioButtonModel.posting) {
                if (oObject.PostingDate === "00000000") {
                  sPathProperty.PostingDateValueState = "Error";
                  //resolve(false);
                } else {
                  sPathProperty.PostingDateValueState = "None";
                  //resolve(true);
                }
                if (oObject.Consumption === "X") {
                  if (oObject.CostCenter === "") {
                    sPathProperty.CostCenterValueState = "Error";
                  } else {
                    sPathProperty.CostCenterValueState = "None";
                  }
                }
                //    sPathProperty.PostingDateValueState =  oObject.Postnr === "00000000" ? "Error" : "None"

                if (oObject.MovementType === "241") {
                  if (oObject.AssetNo === "" || oObject.AssetNo === undefined) {
                    sPathProperty.AssetNoValueState = "Error";
                    // sPathProperty.CostCenterValueState = "None";
                    // sPathProperty.ProjectValueState = "None";
                    // sPathProperty.DestinationLgortValueState = "None";
                    // sPathProperty.DestinationPlantValueState = "None";
                    error = true;
                  } else {
                    // sPathProperty.CostCenterValueState = "None";
                    // sPathProperty.ProjectValueState = "None";
                    sPathProperty.AssetNoValueState = "None";
                    // sPathProperty.DestinationLgortValueState = "None";
                    // sPathProperty.DestinationPlantValueState = "None";
                    error = false;
                  }
                } else if (oObject.MovementType === "201") {
                  if (oObject.CostCenter === "" || oObject.CostCenter === undefined) {
                    //sPathProperty.AssetNoValueState = "Error";
                    sPathProperty.CostCenterValueState = "Error";
                    // sPathProperty.ProjectValueState = "None";
                    // sPathProperty.DestinationLgortValueState = "None";
                    // sPathProperty.DestinationPlantValueState = "None";
                    error = true;
                  } else {
                    sPathProperty.CostCenterValueState = "None";
                    // sPathProperty.ProjectValueState = "None";
                    //sPathProperty.AssetNoValueState = "None";
                    // sPathProperty.DestinationLgortValueState = "None";
                    // sPathProperty.DestinationPlantValueState = "None";
                    error = false;
                  }
                }
                if (
                  error ||
                  oObject.PostingDate === "00000000"
                ) {
                  resolve(false);
                } else {
                  resolve(true);
                }
              }
              that.oMainModel.refresh();
            }
          });
        },

        onSave: function(oEvent) {
          var that = this;
          var _oTable = this.getView().byId("idListTable");
          var aContexts = _oTable.getSelectedContexts();
          if (aContexts.length === 0) {
            MessageBox.error("Please select at least one row");
            return;
          }
          let oEntry = {
            ReservationType: "1",
            CallType: "R",
            SaveReservationDataSet: [],
            SaveReturnSet: [],
          };
          let oTable = this.getView().byId("idListTable");
          let selectedItemsContexts = oTable.getSelectedContexts();
          var validation = false;

          //check if required fields are filled
          this.validateInput(selectedItemsContexts).then(function(check) {
            if (check) {
              for (var i in selectedItemsContexts) {
                var oObject = selectedItemsContexts[i].getObject();
                //var index = selectedItemsContexts[i].getPath().slice(17, 18);
                var index = selectedItemsContexts[i].getPath().split("/")[2];
                if (oObject.__metadata) {
                  delete oObject.__metadata;
                }
                if (oObject.MovementTypeValueState) {
                  delete oObject.MovementTypeValueState;
                }
                if (oObject.Member1ValueState) {
                  delete oObject.Member1ValueState;
                }
                if (oObject.MatnrValueState) {
                  delete oObject.MatnrValueState;
                }
                if (oObject.PlantValueState) {
                  delete oObject.PlantValueState;
                }
                if (oObject.LgortValueState) {
                  delete oObject.LgortValueState;
                }
                if (oObject.RequesterValueState) {
                  delete oObject.RequesterValueState;
                }
                /*  // UnitValueState yerine RequestValueValueState eklendi - 04.07.24-asayar
                if (oObject.UnitValueState) {
                    delete oObject.UnitValueState;
                  }*/
                if (oObject.RequestValueValueState) {
                  delete oObject.RequestValueValueState;
                }

                if (oObject.ValiatonType) {
                  delete oObject.ValiatonType;
                }
                if (oObject.isDestinationPlantEnabled !== undefined) {
                  delete oObject.isDestinationPlantEnabled;
                }
                if (oObject.isProjectEnabled !== undefined) {
                  delete oObject.isProjectEnabled;
                }
                if (oObject.isAssetNoEnabled !== undefined) {
                  delete oObject.isAssetNoEnabled;
                }
                if (oObject.isDestinationStorageEnabled !== undefined) {
                  delete oObject.isDestinationStorageEnabled;
                }
                if (oObject.isCostCenterEnabled !== undefined) {
                  delete oObject.isCostCenterEnabled;
                }
                if (oObject.isTsCodeEnabled !== undefined) {
                  delete oObject.isTsCodeEnabled;
                }
                if (oObject.CostCenterValueState) {
                  delete oObject.CostCenterValueState;
                }
                if (oObject.ProjectValueState) {
                  delete oObject.ProjectValueState;
                }
                if (oObject.AssetNoValueState) {
                  delete oObject.AssetNoValueState;
                }
                if (oObject.DestinationLgortValueState) {
                  delete oObject.DestinationLgortValueState;
                }
                if (oObject.DestinationPlantValueState) {
                  delete oObject.DestinationPlantValueState;
                }
                if (oObject.YReservationDate) {
                  delete oObject.YReservationDate;
                }
                if (oObject.TsCodeValueState) {
                  delete oObject.TsCodeValueState;
                }
                oEntry.SaveReservationDataSet.push(oObject);
              }

              sap.ui.core.BusyIndicator.show(0);
              that.oDataModel.create("/SaveDataSet", oEntry, {
                success: function(odata, Response) {
                  sap.ui.core.BusyIndicator.hide(0);
                  if (Response.data.SaveReturnSet.results.length > 0) {
                    var messageDatas = Response.data.SaveReturnSet.results;
                    var message = "";
                    for (var i = 0; i < messageDatas.length; i++) {
                      if (i === 0) {
                        message = messageDatas[i].Message + "\n";
                      } else {
                        message = message + messageDatas[i].Message + "\n";
                      }
                    }

                    MessageBox.error(message);
                  } else if (Response.data.SaveReturnSet.results.length === 0) {
                    MessageBox.success("Create / Change Approval Succeed");
                  }
                },
                error: function(cc, vv) {
                  sap.ui.core.BusyIndicator.hide(0);
                  MessageBox.error("New entry not created.");
                },
              });
            } else {
              MessageBox.error("Please fill all the required fields");
              return;
            }
          });
        },

        onApprove: function(oEvent) {
          var that = this;
          var _oTable = this.getView().byId("idListTable");
          var aContexts = _oTable.getSelectedContexts();
          if (aContexts.length === 0) {
            MessageBox.error("Please select at least one row");
            return;
          }
          var that = this;
          let oEntry = {
            ReservationType: "2",
            CallType: "R",
            SaveReservationDataSet: [],
            SaveReturnSet: [],
          };
          let oTable = this.getView().byId("idListTable");
          let selectedItemsContexts = oTable.getSelectedContexts();

          for (var i in selectedItemsContexts) {
            var oObject = selectedItemsContexts[i].getObject();

            if (oObject.__metadata) {
              delete oObject.__metadata;
            }
            if (oObject.MovementTypeValueState) {
              delete oObject.MovementTypeValueState;
            }
            if (oObject.Member1ValueState) {
              delete oObject.Member1ValueState;
            }
            if (oObject.MatnrValueState) {
              delete oObject.MatnrValueState;
            }
            if (oObject.PlantValueState) {
              delete oObject.PlantValueState;
            }
            if (oObject.LgortValueState) {
              delete oObject.LgortValueState;
            }
            if (oObject.RequesterValueState) {
              delete oObject.RequesterValueState;
            }
            if (oObject.PostingDateValueState) {
              delete oObject.PostingDateValueState;
            }
            if (oObject.CostCenterValueState) {
              delete oObject.CostCenterValueState;
            }
            if (oObject.ValiatonType) {
              delete oObject.ValiatonType;
            }
            if (oObject.YReservationDate) {
              delete oObject.YReservationDate;
            }
            if (oObject.TsCodeValueState) {
              delete oObject.TsCodeValueState;
            }
            //    oObject.Status = "1";
            oEntry.SaveReservationDataSet.push(oObject);
          }
          sap.ui.core.BusyIndicator.show(0);
          that.oDataModel.create("/SaveDataSet", oEntry, {
            success: function(odata, Response) {
              sap.ui.core.BusyIndicator.hide(0);

              if (Response.data.SaveReturnSet.results.length > 0) {
                var messageDatas = Response.data.SaveReturnSet.results;
                var message = "";
                for (var i = 0; i < messageDatas.length; i++) {
                  if (i === 0) {
                    message = messageDatas[i].Message + "\n";
                  } else {
                    message = message + messageDatas[i].Message + "\n";
                  }
                }

                MessageBox.error(message);
              } else if (Response.data.SaveReturnSet.results.length === 0) {
                MessageBox.information("Approval Succeed", {
                  actions: ["OK"],
                  onClose: function(sAction) {
                    if (sAction === "OK") {
                      that.byId("idListTable").removeSelections();
                      that.onSearch();
                    }
                  }
                });
              }
            },
            error: function(cc, vv) {
              sap.ui.core.BusyIndicator.hide(0);
              MessageBox.error("An error was occured.");
            },
          });
        },

        onPost: function(oEvent) {
          var that = this;
          var _oTable = this.getView().byId("idListTable");

          var aContexts = _oTable.getSelectedContexts();
          if (aContexts.length === 0) {
            MessageBox.error("Please select at least one row");
            return;
          }
          let oEntry = {
            ReservationType: "3",
            CallType: "R",
            SaveReservationDataSet: [],
            SaveReturnSet: []
          };
          let oTable = this.getView().byId("idListTable");
          let selectedItemsContexts = oTable.getSelectedContexts();

          this.validateInput(selectedItemsContexts).then(function(check) {
            if (check) {
              for (var i in selectedItemsContexts) {
                var oObject = selectedItemsContexts[i].getObject();
                //var index = selectedItemsContexts[i].getPath().slice(17, 18);
                var index = selectedItemsContexts[i].getPath().split("/")[2];
                if (oObject.__metadata) {
                  delete oObject.__metadata;
                }
                if (oObject.MatnrValueState) {
                  delete oObject.MatnrValueState;
                }
                if (oObject.MovementTypeValueState) {
                  delete oObject.MovementTypeValueState;
                }
                if (oObject.Member1ValueState) {
                  delete oObject.Member1ValueState;
                }
                if (oObject.PlantValueState) {
                  delete oObject.PlantValueState;
                }
                if (oObject.LgortValueState) {
                  delete oObject.LgortValueState;
                }
                if (oObject.RequesterValueState) {
                  delete oObject.RequesterValueState;
                }
                if (oObject.PostingDateValueState) {
                  delete oObject.PostingDateValueState;
                }
                if (oObject.CostCenterValueState) {
                  delete oObject.CostCenterValueState;
                }
                if (oObject.ValiatonType) {
                  delete oObject.ValiatonType;
                }
                if (oObject.AssetNoValueState) {
                  delete oObject.AssetNoValueState;
                }
                if (oObject.TsCodeValueState) {
                  delete oObject.TsCodeValueState;
                }
                oEntry.SaveReservationDataSet.push(oObject);
                // convert date for abap format
                if (oObject.PostingDate.length > 8) {
                  var x = oObject.PostingDate.split(".");
                  if (x[0].length === 2) {
                    oObject.PostingDate = x[2] + x[1] + x[0];
                  } else {
                    oObject.PostingDate = x[2] + x[1] + "0" + x[0];
                  }
                }
                if (oObject.YReservationDate) {
                  oObject.PostingDate = oObject.YReservationDate;
                  delete oObject.YReservationDate;
                }
              }
              sap.ui.core.BusyIndicator.show(0);
              that.oDataModel.create("/SaveDataSet", oEntry, {
                success: function(odata, Response) {
                  sap.ui.core.BusyIndicator.hide(0);

                  if (Response.data.SaveReturnSet.results.length > 0) {
                    var messageDatas = Response.data.SaveReturnSet.results;
                    var message = "";
                    for (var i = 0; i < messageDatas.length; i++) {
                      if (i === 0) {
                        message = messageDatas[i].Message + "\n";
                      } else {
                        message = message + messageDatas[i].Message + "\n";
                      }
                    }

                    MessageBox.information(message);
                  } else if (Response.data.SaveReturnSet.results.length === 0) {
                    MessageBox.information("Post Succeed", {
                      actions: ["OK"],
                      onClose: function(sAction) {
                        if (sAction === "OK") {
                          that.byId("idListTable").removeSelections();
                          that.onSearch();
                        }
                      }
                    });
                  }
                  that.byId("idListTable").removeSelections();
                },
                error: function(cc, vv) {
                  sap.ui.core.BusyIndicator.hide(0);
                  MessageBox.error("An error was occured.");
                },
              });

            } else {
              MessageBox.error("Please fill all the required fields");
              return;
            }
          });
        },

        onReject: function(oEvent) {
          var _oTable = this.getView().byId("idListTable");
          var aContexts = _oTable.getSelectedContexts();
          if (aContexts.length === 0) {
            MessageBox.error("Please select at least one row");
            return;
          }
          var that = this;
          let oEntry = {
            ReservationType: "4",
            CallType: "R",
            SaveReservationDataSet: [],
            SaveReturnSet: [],
          };
          let oTable = this.getView().byId("idListTable");
          let selectedItemsContexts = oTable.getSelectedContexts();

          for (var i in selectedItemsContexts) {
            var oObject = selectedItemsContexts[i].getObject();

            if (oObject.__metadata) {
              delete oObject.__metadata;
            }
            if (oObject.MatnrValueState) {
              delete oObject.MatnrValueState;
            }
            if (oObject.MovementTypeValueState) {
              delete oObject.MovementTypeValueState;
            }
            if (oObject.Member1ValueState) {
              delete oObject.Member1ValueState;
            }
            if (oObject.PlantValueState) {
              delete oObject.PlantValueState;
            }
            if (oObject.LgortValueState) {
              delete oObject.LgortValueState;
            }
            if (oObject.RequesterValueState) {
              delete oObject.RequesterValueState;
            }
            if (oObject.PostingDateValueState) {
              delete oObject.PostingDateValueState;
            }
            if (oObject.CostCenterValueState) {
              delete oObject.CostCenterValueState;
            }
            if (oObject.ValiatonType) {
              delete oObject.ValiatonType;
            }
            if (oObject.TsCodeValueState) {
              delete oObject.TsCodeValueState;
            }
            oObject.Status = "3";
            oEntry.SaveReservationDataSet.push(oObject);
          }

          // var abc = [{
          //  Status: "3",
          //  Id: "12345678"
          // }];
          // oEntry.SaveReservationDataSet = abc;
          sap.ui.core.BusyIndicator.show(0);
          this.oDataModel.create("/SaveDataSet", oEntry, {
            success: function(odata, Response) {
              sap.ui.core.BusyIndicator.hide(0);

              if (Response.data.SaveReturnSet.results.length > 0) {
                var messageDatas = Response.data.SaveReturnSet.results;
                var message = "";
                for (var i = 0; i < messageDatas.length; i++) {
                  if (i === 0) {
                    message = messageDatas[i].Message + "\n";
                  } else {
                    message = message + messageDatas[i].Message + "\n";
                  }
                }

                MessageBox.error(message);
              } else if (Response.data.SaveReturnSet.results.length === 0) {
                MessageBox.information("Reject Succeed", {
                  actions: ["OK"],
                  onClose: function(sAction) {
                    if (sAction === "OK") {
                      that.byId("idListTable").removeSelections();
                      that.onSearch();
                    }
                  }
                });
              }
            },
            error: function(cc, vv) {
              MessageBox.error("An error was occured.");
            },
          });
        },
        handleConsumtionSelect: function(oEvent) {
          var dSelected = oEvent.getParameter("selected");
          var sPath = oEvent
            .getSource()
            .oPropagatedProperties.oBindingContexts.mainModel.getPath();
          if (dSelected) {
            this.oMainModel.setProperty(sPath + "/Consumption", "X");
            this.oMainModel.refresh();
          }
          debugger;

          // this.oMainModel.setProperty(sPath , oValue)
        },

        handleExcelSchema: function(oEvent) {
          var data = [{
            Serials: "123"
          }, {
            Serials: "134"
          }, {
            Serials: "444"
          }, {
            Serials: "222"
          }, {
            Serials: "333"
          }, {
            Serials: "444"
          }, {
            Serials: "123"
          }, {
            Serials: "321"
          }, {
            Serials: "768"
          }, ];

          var filename = "serials.xlsx";
          var ws = XLSX.utils.json_to_sheet(data);
          var wb = XLSX.utils.book_new();
          XLSX.utils.book_append_sheet(wb, ws, "Serials");
          XLSX.writeFile(wb, filename);
        },

        selectedMovementType: function(oEvent) {
          debugger;
          var movementTypeValue = oEvent.getSource().getBinding("value").getValue();
          var index = oEvent.getSource().getBinding("items").getContext().sPath;

          if (this.oMainModel.getProperty(index + "/Member2") !== "") {
            if (oldAllower === "" || oldAllower === undefined) {
              oldAllower = this.oMainModel.getProperty(index + "/Member2");
            } else {
              if (oldAllower !== this.oMainModel.getProperty(index + "/Member2")) {
                if (movementTypeValue !== "411" || movementTypeValue !== "415") {
                  this.oMainModel.setProperty(index + "/Member2", oldAllower);
                }
              }
            }

          }
          if (this.oMainModel.getProperty(index + "/Member1") !== "") {
            if (oldApprover === "" || oldApprover === undefined) {
              oldApprover = this.oMainModel.getProperty(index + "/Member1");
            } else {
              if (oldApprover !== this.oMainModel.getProperty(index + "/Member1")) {
                if (movementTypeValue !== "411" || movementTypeValue !== "415") {
                  this.oMainModel.setProperty(index + "/Member1", oldApprover);
                }
              }
            }
          }

          this.oMainModel.setProperty(index + "/Matnr", "");
          this.oMainModel.setProperty(index + "/Maktx", "");
          this.oMainModel.setProperty(index + "/Plant", "");
          this.oMainModel.setProperty(index + "/Lgort", "");
          this.oMainModel.setProperty(index + "/Lgobe", "");
          this.oMainModel.setProperty(index + "/MatPspnr", "");
          //  this.oMainModel.setProperty(index + "/Menge", "");  // Menge yerine RequestValue eklendi - 04.07.24-asayar
          this.oMainModel.setProperty(index + "/RequestValue", "");
          this.oMainModel.setProperty(index + "/DestinationPlant", "");
          this.oMainModel.setProperty(index + "/DestinationLgort", "");
          this.oMainModel.setProperty(index + "/Requester", "");
          this.oMainModel.setProperty(index + "/Member1", "");
          this.oMainModel.setProperty(index + "/Member2", "");
          this.oMainModel.setProperty(index + "/CostCenter", "");
          this.oMainModel.setProperty(index + "/TsCode", "");

          if (movementTypeValue === "201") {
            this.oMainModel.setProperty(index + "/isDestinationPlantEnabled", false);
            this.oMainModel.setProperty(index + "/isProjectEnabled", false);
            //this.oMainModel.setProperty(index + "/isAssetNoEnabled", false);
            this.oMainModel.setProperty(index + "/isDestinationStorageEnabled", false);
            this.oMainModel.setProperty(index + "/isCostCenterEnabled", true);
            this.oMainModel.setProperty(index + "/isTsCodeEnabled", false);
            this.oMainModel.setProperty("/isTsCodeEnabled", false);
            // this.oMainModel.setProperty(index + "/Member1", oldApprover);
            // this.oMainModel.setProperty(index + "/Member2", oldAllower);
          } else if (movementTypeValue === "221") {
            this.oMainModel.setProperty(index + "/isDestinationPlantEnabled", false);
            this.oMainModel.setProperty(index + "/isProjectEnabled", true);
            //this.oMainModel.setProperty(index + "/isAssetNoEnabled", true);
            this.oMainModel.setProperty(index + "/isDestinationStorageEnabled", false);
            this.oMainModel.setProperty(index + "/isCostCenterEnabled", true);
            this.oMainModel.setProperty(index + "/isTsCodeEnabled", false);
            this.oMainModel.setProperty("/isTsCodeEnabled", false);
            // this.oMainModel.setProperty(index + "/Member1", oldApprover);
            // this.oMainModel.setProperty(index + "/Member2", oldAllower);
          } else if (movementTypeValue === "241") {
            this.oMainModel.setProperty(index + "/isDestinationPlantEnabled", false);
            this.oMainModel.setProperty(index + "/isProjectEnabled", false);
            //this.oMainModel.setProperty(index + "/isAssetNoEnabled", true);
            this.oMainModel.setProperty(index + "/isDestinationStorageEnabled", false);
            this.oMainModel.setProperty(index + "/isCostCenterEnabled", true);
            this.oMainModel.setProperty(index + "/isTsCodeEnabled", false);
            this.oMainModel.setProperty("/isTsCodeEnabled", false);
            // this.oMainModel.setProperty(index + "/Member1", oldApprover);
            // this.oMainModel.setProperty(index + "/Member2", oldAllower);
          } else if (movementTypeValue === "311") {
            this.oMainModel.setProperty(index + "/isDestinationPlantEnabled", true);
            this.oMainModel.setProperty(index + "/isProjectEnabled", true);
            //this.oMainModel.setProperty(index + "/isAssetNoEnabled", false);
            this.oMainModel.setProperty(index + "/isDestinationStorageEnabled", true);
            this.oMainModel.setProperty(index + "/isCostCenterEnabled", false);
            this.oMainModel.setProperty(index + "/isTsCodeEnabled", false);
            this.oMainModel.setProperty("/isTsCodeEnabled", false);
            // this.oMainModel.setProperty(index + "/Member1", oldApprover);
            // this.oMainModel.setProperty(index + "/Member2", oldAllower);
          } else if (movementTypeValue === "541") {
            this.oMainModel.setProperty(index + "/isDestinationPlantEnabled", false);
            this.oMainModel.setProperty(index + "/isProjectEnabled", false);
            //this.oMainModel.setProperty(index + "/isAssetNoEnabled", false);
            this.oMainModel.setProperty(index + "/isDestinationStorageEnabled", false);
            this.oMainModel.setProperty(index + "/isCostCenterEnabled", true);
            this.oMainModel.setProperty(index + "/isTsCodeEnabled", true);
            this.oMainModel.setProperty("/isTsCodeEnabled", true);
            // this.oMainModel.setProperty(index + "/Member1", oldApprover);
            // this.oMainModel.setProperty(index + "/Member2", oldAllower);
          } else if (movementTypeValue === "411") {
            var that = this;
            this.getAllower(movementTypeValue).then(function() {
              that.oMainModel.setProperty(index + "/isDestinationPlantEnabled", false);
              that.oMainModel.setProperty(index + "/isProjectEnabled", true);
              //that.oMainModel.setProperty(index + "/isAssetNoEnabled", false);
              that.oMainModel.setProperty(index + "/isDestinationStorageEnabled", false);
              that.oMainModel.setProperty(index + "/isCostCenterEnabled", false);
              that.oMainModel.setProperty(index + "/Member1", newApprover);
              that.oMainModel.setProperty(index + "/Member2", "");
              this.oMainModel.setProperty(index + "/isTsCodeEnabled", false);
              this.oMainModel.setProperty("/isTsCodeEnabled", false);
            });
          } else if (movementTypeValue === "415") {
            var that = this;
            this.getAllower(movementTypeValue).then(function() {
              that.oMainModel.setProperty(index + "/isDestinationPlantEnabled", false);
              that.oMainModel.setProperty(index + "/isProjectEnabled", true);
              //that.oMainModel.setProperty(index + "/isAssetNoEnabled", false);
              that.oMainModel.setProperty(index + "/isDestinationStorageEnabled", false);
              that.oMainModel.setProperty(index + "/isCostCenterEnabled", false);
              that.oMainModel.setProperty(index + "/Member1", newApprover);
              that.oMainModel.setProperty(index + "/Member2", "");
              this.oMainModel.setProperty(index + "/isTsCodeEnabled", false);
              this.oMainModel.setProperty("/isTsCodeEnabled", false);
            });
          }
        },

        getApproversList: function(path) {
          var that = this;
          var movementType = that.oMainModel.getProperty(path + "MovementType");
          var oEntry = {
            Key: "",
            CallType: "R",
            ReservationRequestioner: this.oMainModel.getProperty(path + "Requester"),
            SearchHelpSet: [],
            GetListReturnSet: [],
            ReservationMovementType: movementType,
            SearchHelpNameSet: [{
              Name: "RESERVATION_APPROVER"
            }, ],
          };

          debugger

          this.oDataModel.create("/GetListSet", oEntry, {
            success: function(odata, Response) {
              if (odata !== "" || odata !== undefined) {
                var messageData = Response.data.GetListReturnSet.results;

                if (messageData.length === 0) {
                  var data = Response.data.SearchHelpSet.results;
                  that.oMainModel.setProperty("/REQUESTIONER", data);
                } else if (messageData.length > 0) {
                  MessageBox.error(messageData[0].Message);
                  that.oMainModel.setProperty("/REQUESTIONER", []);
                }

              }
            },
            error: function(cc, vv) {
              MessageBox.error("An error has occured.");
            },
          });
        },

        getAllower: function(moveType) {
          var that = this
          return new Promise(function(resolve, reject) {

            var oEntry = {
              CallType: "R",
              ReservationMovementType: moveType,
              ReservationDataSet: []
            };

            that.oDataModel.create("/GetListSet", oEntry, {
              success: function(odata, Response) {
                sap.ui.core.BusyIndicator.hide(0);
                if (odata !== "" || odata !== undefined) {
                  newApprover = Response.data.YReservationApprover;
                  resolve(true);
                }
              },
              error: function(cc, vv) {
                sap.ui.core.BusyIndicator.hide(0);
                MessageBox.error("An error has occured.");
                resolve(false);
              },
            });
          });
        },

        getCostCenter: function(path) {
          var that = this;
          return new Promise(function(resolve, reject) {
            var reservationer = that.oMainModel.getProperty(path + "Requester");
            var movementType = that.oMainModel.getProperty(path + "MovementType");

            var oEntry = {
              Key: "",
              CallType: "R",
              ReservationRequestioner: reservationer,
              ReservationMovementType: movementType,
              SearchHelpSet: [],
              SearchHelpNameSet: [{
                Name: "COSTCENTER"
              }, ],
            };

            that.oDataModel.create("/GetListSet", oEntry, {
              success: function(odata, Response) {
                if (odata !== "" || odata !== undefined) {
                  costcenterFiltered = Response.data.SearchHelpSet.results;
                  resolve(true);
                }
              },
              error: function(cc, vv) {
                MessageBox.error("An error has occured.");
              },
            });

          });
        },
        getStorageLocation: function(path) {
          var that = this;
          return new Promise(function(resolve, reject) {
            var matnr = that.oMainModel.getProperty(path + "Matnr");
            var bwkey = that.oMainModel.getProperty(path + "Plant");

            var oEntry = {
              Key: "",
              CallType: "R",
              ReservationImValTypeSet: [{
                Matnr: matnr,
                Bwkey: bwkey
              }],
              SearchHelpSet: [],
              SearchHelpNameSet: [{
                Name: "LGORT"
              }, ],
            };

            that.oDataModel.create("/GetListSet", oEntry, {
              success: function(odata, Response) {
                if (odata !== "" || odata !== undefined) {
                  storageLocationFiltered = Response.data.SearchHelpSet.results;
                  resolve(true);
                }
              },
              error: function(cc, vv) {
                MessageBox.error("An error has occured.");
              },
            });

          });
        },

        getDestStorageLocation: function(path) {
          var that = this;
          return new Promise(function(resolve, reject) {
            var destinationPlant = that.oMainModel.getProperty(path + "DestinationPlant");

            var oEntry = {
              Key: "",
              CallType: "R",
              ReservationDestPlant: destinationPlant,
              SearchHelpSet: [],
              SearchHelpNameSet: [{
                Name: "RES_DEST_LOC"
              }, ],
            };

            that.oDataModel.create("/GetListSet", oEntry, {
              success: function(odata, Response) {
                if (odata !== "" || odata !== undefined) {
                  destStorageLocationFiltered = Response.data.SearchHelpSet.results;
                  resolve(true);
                }
              },
              error: function(cc, vv) {
                MessageBox.error("An error has occured.");
              },
            });

          });
        },

        onSelectRows: function(oEvent) {
          debugger;
          var selectedItems = oEvent.getSource().getBindingContext("mainModel").getPath();
          var materials = [];

          var item = {};
          item.Low = this.oMainModel.getProperty(selectedItems).Matnr;
          item.Option = "EQ";
          item.Sign = "I";
          materials.push(item);

          var oEntry = {
            Key: "",
            CallType: "R",
            ReservationType: "1",
            ReservationDataSet: [],
            ReservationMatTextSet: [],
            RangeForReservationMaterialSet: materials
          };
          sap.ui.core.BusyIndicator.show(0);
          this.oDataModel.create("/GetListSet", oEntry, {
            success: function(odata, Response) {
              sap.ui.core.BusyIndicator.hide(0);
              if (odata !== "" || odata !== undefined) {
                var tanimList = Response.data.ReservationMatTextSet.results[0];

                if (tanimList !== undefined) {
                  var message = "";

                  message = "English: " + tanimList.MateriallongEn + "\n" + "\n" + "Albanian: " + tanimList.MateriallongAn + "\n";

                  MessageBox.information(message);
                } else {
                  MessageBox.error("Long texts cannot found!");
                }
              }

            },
            error: function(cc, vv) {
              sap.ui.core.BusyIndicator.hide(0);
              MessageBox.error("An error has occured.");
            },
          });
        },
        //19.07.24-asayar <
        onFilterChange: function() {
            this.onSearch();
          } // >

      }
    );
  }
);