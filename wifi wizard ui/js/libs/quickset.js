function ModuleLogic(view) {
    var that = this;
    this.initObj = {},
    this.init = function() {
        this.currenPageId = "select",
        this.nextPageId = null,
        this.initEvent(),
        that.getValue()
    }
    ,
    this.initEvent = function() {
        $("#selectNext").on("click", function() {
            var selected = !1
              , upperWifiName = ""
              , securityMode = ""
              , channel = ""
              , signal = ""
              , obj = {};
            return $('[name="wifiSelect"]').each(function() {
                var trIndex = $(this).parents("tr").attr("index");
                $(this)[0].checked && (selected = !0,
                upperWifiName = that.initObj[trIndex].wifiScanSSID,
                securityMode = that.initObj[trIndex].wifiScanSecurityMode,
                channel = that.initObj[trIndex].wifiScanChannel,
                signal = that.initObj[trIndex].wifiScanSignalStrength)
            }),
            selected ? "UNKNOW" === securityMode ? void alert(_("The encryption of the base station is WEP. The extender doesn't support this encryption (WEP).")) : (parseInt(signal) < -72 && alert(_("The selected WiFi signal is weak. For stable connection, move the extender close to the wireless router or access point.")),
            obj = {
                wifiName: upperWifiName,
                wifiSecurityMode: securityMode,
                wifiChannel: channel
            },
            view.changePage("select", "details"),
            view.initHtml(obj),
            void ("NONE" === securityMode ? $("#wifiPwdCon").addClass("none") : ($("#wifiPwdCon").removeClass("none"),
            $("#wifiPwd").val("").attr({
                disabled: !1,
                placeholder: _("Enter the WiFi password of the Base Station")
            })))) : void alert(_("Please select a WiFi name…"))
        }),
        $("#back").on("click", function() {
            view.changePage("details", "select")
        }),
        $("#keepUpper").on("click", view.checkKeepUppserStauts),
        $("#ok").on("click", function() {
            view.validate.checkAll()
        }),
        $("#refreshTable").on("click", function() {
            that.getValue()
        }),
        $("#extend").on("click", function() {
            window.location.reload()
        });
        var $ele = $("#extenderPwd");
        isSupChangeType($ele) && ($("#iconContainer").on("click", ".icon-show", function() {
            $(this).removeClass("icon-show").addClass("icon-hide"),
            $ele.attr("type", "text")
        }),
        $("#iconContainer").on("click", ".icon-hide", function() {
            $(this).removeClass("icon-hide").addClass("icon-show"),
            $ele.attr("type", "password")
        }));
        var $ele1 = $("#wifiPwd");
        isSupChangeType($ele) && ($("#wifiPwdCon").on("click", ".icon-show", function() {
            $(this).removeClass("icon-show").addClass("icon-hide"),
            $ele1.attr("type", "text")
        }),
        $("#wifiPwdCon").on("click", ".icon-hide", function() {
            $(this).removeClass("icon-hide").addClass("icon-show"),
            $ele1.attr("type", "password")
        })),
        $("#extenderName").addPlaceholder(_("WiFi Name of the Extender")),
        $("#extenderPwd").initPassword(_("WiFi Password of the Extender")),
        $("#wifiPwd").initPassword(_("Enter the WiFi password of the Base Station")),
        $("#wifiPwd_").parent().find(".placeholder-text").css("width", "285px")
    }
    ,
    this.getValue = function() {
        $("#wifiScanTbody").html(""),
        $("#selectNext").addClass("none"),
        $("#refreshTable").addClass("none"),
        $("#wifiScan").prev().addClass("invisible"),
        $("#loading").removeClass("none"),
        $.GetSetData.setData("goform/getWizard", {
            random: Math.random(),
            module1: "wifiScan"
        }, that.initValue)
    }
    ,
    this.initValue = function(obj) {
        var timeoutStr = '<tr><td colspan="3" class="text-danger">' + _("SSID Scanning timed out!") + "</td></tr>";
        try {
            obj = $.parseJSON(obj)
        } catch (e) {
            return $("#wifiScanTbody").html(""),
            void $("#wifiScanTbody").append(timeoutStr)
        }
        if (obj.timeout && ($("#wifiScanTbody").html(""),
        $("#wifiScanTbody").append(timeoutStr)),
        $("#loading").addClass("none"),
        $("#refreshTable").removeClass("none"),
        obj.wifiScan) {
            $("#wifiScan").prev().removeClass("invisible");
            var signal, listObj = obj.wifiScan.sort(function(a, b) {
                return parseInt(a.wifiScanSignalStrength) > parseInt(b.wifiScanSignalStrength) ? -1 : 1
            }), tableStr = "";
            that.initObj = obj.wifiScan,
            $("#selectNext").removeClass("none");
            for (var i = 0, l = listObj.length; l > i; i++)
                tableStr += '<tr index="' + i + '"><td style="width: 20%"><input type="radio" name="wifiSelect"/></td>',
                tableStr += '<td style="width: 30%" class="fixed" title="' + escapeText(listObj[i].wifiScanSSID) + '">' + escapeText(listObj[i].wifiScanSSID) + "</td>",
                signal = parseInt(listObj[i].wifiScanSignalStrength, 10),
                signal = signal >= -45 ? "signal-4" : -45 > signal && signal >= -60 ? "signal-3" : -60 > signal && signal >= -74 ? "signal-2" : "signal-1",
                tableStr += '<td style="width: 25%;padding-right: 10px;"><span class="' + signal + ' scan-icon"></span>',
                tableStr += "NONE" !== listObj[i].wifiScanSecurityMode ? '<span class="icon-lock scan-icon"><input type="hidden" value=' + listObj[i].wifiScanSecurityMode + '><input type="hidden" value=' + listObj[i].wifiScanChannel + "></span>" : '<span><input type="hidden" value="NONE"/></span>',
                tableStr += "</td></tr>";
            $("#wifiScanTbody").append(tableStr)
        }
    }
}
function isSupChangeType(passwordElem) {
    try {
        if (passwordElem.attr("type", "text"),
        "text" === passwordElem.attr("type"))
            return passwordElem.attr("type", "password"),
            !0
    } catch (d) {
        return !1
    }
}
function ModuleView() {
    function endSetup() {
        var checkBridgeT = null
          , timer = 0
          , bridgeReturnFlag = !1;
        $("#savingWrap").show(),
        $("#savedWrap").hide(),
        checkBridgeT = setInterval(function() {
            timer > 60 ? (clearInterval(checkBridgeT),
            bridgeReturnFlag ? extendFail(_("Timed Out! Please extend again!")) : ($("#savingWrap").hide(),
            $("#savedWrap").show(),
            $("#successinternetWrap").html(_("Extended Successfully!")).show(),
            $("#savedWrap .content").html("&nbsp;").addClass("icon-success"))) : timer++,
            bridgeReturnFlag = !1,
            $.GetSetData.getJson("goform/getStatusBeforeBridge", function(data) {
                bridgeReturnFlag = !0,
                "0" === data.extended ? (clearInterval(checkBridgeT),
                extendFail(_("Failed to extend. Please extend again!"))) : "1" === data.extended && (clearInterval(checkBridgeT),
                $("#savingWrap").hide(),
                $("#savedWrap").show(),
                $("#successinternetWrap").html(_("Extended Successfully!")).show(),
                $("#savedWrap .content").html("&nbsp;").addClass("icon-success"))
            })
        }, 500)
    }
    function extendFail(msg) {
        $("#savingWrap").hide(),
        $("#savedWrap").show(),
        $("#successinternetWrap").html(msg).show(),
        $("#nameModified").hide(),
        $("#extend").show(),
        $("#savedWrap .content").html("&nbsp;").addClass("icon-cancel").css("width", "202px")
    }
    var that = this;
    this.currenPageId = null,
    this.nextPageId = null,
    this.checkKeepUppserStauts = function() {
        var selected = $("#keepUpper").prop("checked");
        selected ? $("#extenderInfo").addClass("none") : $("#extenderInfo").removeClass("none")
    }
    ,
    this.initHtml = function(obj) {
        $("#wifiName").html(obj.wifiName),
        $("#wifiSecurityMode").val(obj.wifiSecurityMode),
        $("#wifiChannel").val(obj.wifiChannel),
        $("#keepUpper").prop("checked", !0),
        that.checkKeepUppserStauts()
    }
    ,
    this.changePage = function(currenPage, nextPage) {
        $("#" + currenPage).hide(),
        $("#" + nextPage).show(),
        this.currenPageId = currenPage,
        this.nextPageId = nextPage,
        $(".breadcrumb .active").removeClass("active"),
        "details" === nextPage ? $(".breadcrumb").find("li").eq(1).addClass("active") : "select" === nextPage ? $(".breadcrumb").find("li").eq(0).addClass("active") : $(".text-right").hide(),
        "doneWrap" == nextPage && ($("#ssid-msg").text("modifiedName"),
        endSetup())
    }
    ,
    this.validate = $.validate({
        custom: function() {},
        success: function() {
            that.preSubmit()
        },
        error: function() {}
    }),
    this.preSubmit = function() {
        var checked = $("#keepUpper").prop("checked")
          , data = {
            module1: "setExtenderWifi",
            wifiRelaySSID: $("#wifiName").text() || "",
            wifiRelaySecurityMode: $("#wifiSecurityMode").val() || "",
            wifiRelayPwd: $("#wifiPwd").val() || "",
            wifiRelayChannel: $("#wifiChannel").val() || "",
            wizardSSID: checked ? $("#wifiName").text() || "" : $("#extenderName").val() || "",
            wizardSSIDPwd: checked ? $("#wifiPwd").val() || "" : $("#extenderPwd").val() || ""
        };
        $("#nameModified").removeClass("none").html(_("The WiFi name of the extender is changed into %s, please connect again.", [data.wizardSSID])),
        that.changePage("details", "doneWrap");
        var subStr = objToString(data);
        $.post("goform/setWizard", subStr, function() {})
    }
}
$(function() {
    var moduleView = new ModuleView
      , moduleLogic = new ModuleLogic(moduleView);
    moduleLogic.init()
});
