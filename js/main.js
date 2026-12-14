// spinner stuff
function showSpinnerWithoutBackground() { $("#innerspinner").show() }
function hideSpinner() { $("#innerspinner").hide(); }

function checknekoloaded(cb) {
    if (document.getElementById("layerNeko0")) {
        cb();
        return;
    }
    const obs = new MutationObserver(function() {
        if (document.getElementById("layerNeko0")) {
            obs.disconnect();
            cb();
        }
    });
    obs.observe(document.body,{childList:true,subtree:true});
}


function getFormattedDate() {
    const date = new Date();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return month + day;
}

function initClock() {
    function startClockcmn() {
        var el = document.getElementById("currTime");
        if (el) {
            el.style.color = "turquoise";
            el.style.fontWeight = "bold";
            el.style.fontSize = "24px";
            const t = new Date();
            const opt = {
                timeZone: "Europe/Rome",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                year: "numeric",
                month: "2-digit",
                day: "2-digit"
            };
            const formatter = new Intl.DateTimeFormat("it-IT", opt);
            el.innerHTML = formatter.format(t);
            setTimeout(initClock, 1000);
        }
    }

    startClockcmn();
}

const apiHeaders = {
    "User-Agent": "-",
    "Accept": "application/json; charset=utf-8",
    "Accept-Language": "en-US;q=1.0,en;q=0.9,*;q=0.5",
    "Save-Data": "on",
}

function initFavicon(PATH, frames, interval) {
    //let uacheck = navigator.userAgent.toLowerCase().includes("firefox");
    let ico = document.querySelector("link[rel='icon']") || document.createElement("link");
    ico.rel = "icon";
    ico.type = "image/x-icon"

    //if (!uacheck) {
        var i = 0;
        setInterval(() => {
            ico.href = `${PATH}/frame_${i % frames}.png`;
            i++;
        }, interval);/*
    } else {
        ico.href = "/images/favicon_ani.gif";
        ico.type = "image/gif";
    }*/

    document.head.appendChild(ico);
}

function setCookie(name, value, days) {
    var expires = "";
    if (days) {
        var date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
}

function getCookie(name) {
    var nameEQ = name + "=";
    var ca = document.cookie.split(';');
    for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

function playsnd(file) {
    var au = new Audio("/sound/"+file);
    au.volume=1;
    au.loop=false;
    au.play();
}

/*
    <script type="text/javascript">
        <!--
        function initPgCmn() { initFavicon("/images/favicon/", 19, 200); initClock(); }

        $(document).ready(function () {
            if (getCookie("hasrun") !== "true") {
                var $dialog = $('.ktvdialog_container');
                var $overlay = $('.gradientforktvdialog');
                var dialogSnd = document.getElementById("dialogsnd");

                $dialog.show();
                $overlay.show();

                $overlay.fadeIn(300);
                $dialog.css('transform', 'translate(-50%, -50%)');
                dialogSnd.loop = false;
                dialogSnd.play();

                setTimeout(function () {
                    $dialog.css('transform', 'translate(-50%, -150%)');
                    setTimeout(function () {
                        $dialog.hide();
                        $overlay.fadeOut(300);
                    }, 300);
                    setCookie("hasrun", "true", 3650);
                }, 900);
            } else {
                $('.ktvdialog_container').hide();
                $('.gradientforktvdialog').hide();
            }
        });
        //<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
        //-->
    </script>
*/
/*
    <noscript>
        <div class="gradientforktvdialog" id="ktvdialognotfounderror"></div>
        <div class="othergradient" id="gradientktvOTHER" style="display: none;"></div>
        <audio src="/sound/ktv_popup.wav" preload="auto" autoplay="autoplay" id="errsnd"></audio>
        <!--<audio src="/sound/break.ogg" preload="auto" autoplay="autoplay" id="errsnd"></audio>-->
        <style type="text/css">.ktvdialog_container { display: none !important; } </style>
        <div class="noscript_dialog_container">
            <img src="images/Dialog.png" class="noscript_dialog_image" draggable="false" />
            <div class="noscript_dialog_text">
                An error has occurred while trying to<br />navigate to this page.<br /><br />
                Please enable JavaScript.<br /><br />
                no cool effects without that :(
            </div>
            <a href="https://www.enable-javascript.com/" class="noscript_dialog_button">
                <span>Learn how<br />to</span>
            </a>
        </div>
    </noscript>
    //noscriptdialog
*/

/* don't call twice*/
// these are better on a 1024x768 monitor tbh 
function KTV_ShowAlert(
    dialogtext,
    okbtntext,
    okbtnaction,
    okbtnhref,
    showtransparentgradient = true,
    soundtype = "KTV_SND_PACK",
    mimicogch = true,
    dowait = true,
    dialogclassname = ".ktvdialog_container",
    gradientclassname = '.gradientforktvdialog',
) {
    var $dialog = $(dialogclassname);
    var $overlay = $(gradientclassname);
    var dialogSnd = document.getElementById("dialogsnd");
    var dialog_inner = document.getElementsByClassName("ktvdialog_text")[0];
    var okbtn_inner = document.getElementById("ktvdialog_innertext");
    var okbtn_cnt = document.getElementsByClassName("ktvdialog_button")[0];
    var cbtn = document.getElementsByClassName("ktv_btn_cancel")[0];
    var kbtn = document.getElementsByClassName("ktv_btn_ok")[0];
    if (cbtn && kbtn) {
        cbtn.style.display = "none";
        kbtn.style.display = "none";
    }

    if ($dialog == null || $overlay == null) {
        return undefined;
    }

    if (dialog_inner == undefined || okbtn_inner == undefined || okbtn_cnt == undefined) {
        return undefined;
    }

    if (soundtype == "FLASHPLAYERSE") {
        mimicogch = false;
    }

    dialog_inner.innerHTML = dialogtext;
    okbtn_inner.innerHTML = okbtntext;
    document.querySelector('.ktvdialog_button').setAttribute("href", okbtnhref);
    okbtn_cnt.style.display = "block";
    $dialog.show();
    $overlay.show();
    $("body").css({"overflow":"hidden"});

    if (showtransparentgradient) {
        $overlay.addClass('transparentgradient_ktv');
    } else {
        $overlay.removeClass('transparentgradient_ktv')
    }

    if (soundtype == "KTV_SND_PACK") {
        dialogSnd = document.getElementById("popup_ktv");
    } else if (soundtype == "FLASHPLAYERSE") {
        dialogSnd = document.getElementById("dialogsnd");
    }


    $overlay.fadeIn(300, function () {
        if (dialogSnd != null) {
            dialogSnd.play();
        }
        $dialog.css('transform', 'translate(-50%, -50%)');
    });

    function doAction() {
        if (soundtype == "KTV_SND_PACK") {
            document.getElementById("selsnd_ktv").play();
        } else if (soundtype == "FLASHPLAYERSE") {
            document.getElementById("selsnd").play();
        }

        if (dowait) {
            setTimeout(function () {
                $dialog.css('transform', 'translate(-50%, -150%)');

                setTimeout(function () {
                    $dialog.hide();
                    $overlay.fadeOut(600);

                    window.location.href = okbtnaction;
                }, 600);
            }, 300);
        } else {
            $dialog.css('transform', 'translate(-50%, -150%)');

            setTimeout(function () {
                $dialog.hide();
                $overlay.fadeOut(600);
                $("body").css({"overflow":"auto"});
                window.location.href = okbtnaction;
            }, 600);
        }
    }

    $('.ktvdialog_button').off('click').on('click', function (e) {
        e.preventDefault();
        var aud = null;
        if (soundtype == "KTV_SND_PACK") {
            var aud02 = document.getElementById("popup_ktv_exit");

            aud = document.getElementById("selsnd_ktv");
            aud.currentTime = 0;
            aud.loop = false;
            aud.play();

            if (mimicogch) {
                // KTV_POPUP_EXIT
                aud02.currentTime = 0;
                aud02.loop = false;
                var KTV_POPUP_EXIT_TIMEOUT = 50;
                if (dowait) {
                    KTV_POPUP_EXIT_TIMEOUT = 150;
                }
                setTimeout(() => {
                    aud02.play();
                }, KTV_POPUP_EXIT_TIMEOUT);
            }
        } else if (soundtype == "FLASHPLAYERSE") {
            aud = document.getElementById("selsnd");
            aud.currentTime = 0;
            aud.loop = false;
            aud.play();
        }
        doAction();
    });

    $('.ktvdialog_button').off('mouseover').on('mouseover', function (e) {
        e.preventDefault();
        var audio = null;
        if (soundtype == "KTV_SND_PACK") {
            if (!mimicogch) {
                var audio = null;
            } else {
                var audio = document.getElementById("hvrsnd_ktv");
                audio.loop = false;
                audio.currentTime = 0;
                audio.play();
            }
        } else if (soundtype == "FLASHPLAYERSE") {
            audio = document.getElementById("hvrsnd");
            audio.loop = false;
            audio.currentTime = 0;
            audio.play();
        }
    })
    return "OK";
}

function KTV_ShowAlertWithDialogGradient(
    dialogtext,
    okbtntext,
    okbtnaction,
    okbtnhref,
    soundtype = "KTV_SND_PACK",
    mimicogch = true,
    dowait = true,
    dialogclassname = ".ktvdialog_container",
    gradientclassname = '.othergradient',
) {
    var $dialog = $(dialogclassname);
    var $overlay = $(gradientclassname);
    var dialogSnd = document.getElementById("dialogsnd");
    var dialog_inner = document.getElementsByClassName("ktvdialog_text")[0];
    var okbtn_inner = document.getElementById("ktvdialog_innertext");
    var okbtn_cnt = document.getElementsByClassName("ktvdialog_button")[0];
    var cbtn = document.getElementsByClassName("ktv_btn_cancel")[0];
    var kbtn = document.getElementsByClassName("ktv_btn_ok")[0];
    if (cbtn && kbtn) {
        cbtn.style.display = "none";
        kbtn.style.display = "none";
    }

    if ($dialog == null || $overlay == null) {
        return undefined;
    }

    if (dialog_inner == undefined || okbtn_inner == undefined || okbtn_cnt == undefined) {
        return undefined;
    }

    if (soundtype == "FLASHPLAYERSE") {
        mimicogch = false;
    }

    dialog_inner.innerHTML = dialogtext;
    okbtn_inner.innerHTML = okbtntext;
    document.querySelector('.ktvdialog_button').setAttribute("href", okbtnhref);
    okbtn_cnt.style.display = "block";
    $dialog.show();
    $overlay.show();
    $overlay.addClass('othergradient');

    if (soundtype == "KTV_SND_PACK") {
        dialogSnd = document.getElementById("popup_ktv");
    } else if (soundtype == "FLASHPLAYERSE") {
        dialogSnd = document.getElementById("dialogsnd");
    }


    $overlay.fadeIn(300, function () {
        if (dialogSnd != null) {
            dialogSnd.play();
        }
        $dialog.css('transform', 'translate(-50%, -50%)');
    });

    function doAction() {
        if (soundtype == "KTV_SND_PACK") {
            document.getElementById("selsnd_ktv").play();
        } else if (soundtype == "FLASHPLAYERSE") {
            document.getElementById("selsnd").play();
        }

        if (dowait) {
            setTimeout(function () {
                $dialog.css('transform', 'translate(-50%, -150%)');

                setTimeout(function () {
                    $dialog.hide();
                    $overlay.fadeOut(600);

                    window.location.href = okbtnaction;
                }, 600);
            }, 300);
        } else {
            $dialog.css('transform', 'translate(-50%, -150%)');

            setTimeout(function () {
                $dialog.hide();
                $overlay.fadeOut(600);

                window.location.href = okbtnaction;
            }, 600);
        }
    }

    $('.ktvdialog_button').off('click').on('click', function (e) {
        e.preventDefault();
        var aud = null;
        if (soundtype == "KTV_SND_PACK") {
            var aud02 = document.getElementById("popup_ktv_exit");

            aud = document.getElementById("selsnd_ktv");
            aud.currentTime = 0;
            aud.loop = false;
            aud.play();

            if (mimicogch) {
                // KTV_POPUP_EXIT
                aud02.currentTime = 0;
                aud02.loop = false;
                var KTV_POPUP_EXIT_TIMEOUT = 50;
                if (dowait) {
                    KTV_POPUP_EXIT_TIMEOUT = 150;
                }
                setTimeout(() => {
                    aud02.play();
                }, KTV_POPUP_EXIT_TIMEOUT);
            }
        } else if (soundtype == "FLASHPLAYERSE") {
            aud = document.getElementById("selsnd");
            aud.currentTime = 0;
            aud.loop = false;
            aud.play();
        }
        doAction();
    });

    $('.ktvdialog_button').off('mouseover').on('mouseover', function (e) {
        e.preventDefault();
        var audio = null;
        if (soundtype == "KTV_SND_PACK") {
            if (!mimicogch) {
                var audio = null;
            } else {
                var audio = document.getElementById("hvrsnd_ktv");
                audio.loop = false;
                audio.currentTime = 0;
                audio.play();
            }
        } else if (soundtype == "FLASHPLAYERSE") {
            audio = document.getElementById("hvrsnd");
            audio.loop = false;
            audio.currentTime = 0;
            audio.play();
        }
    })
    return "OK";
}

function KTV_ShowPersistentAlert(
    dialogtext,
    showtransparentgradient = true,
    soundtype = "KTV_SND_PACK",
    mimicogch = true,
    dialogclassname = ".ktvdialog_container",
    gradientclassname = '.gradientforktvdialog',
) {
    var $dialog = $(dialogclassname);
    var $overlay = $(gradientclassname);
    var dialogSnd = document.getElementById("dialogsnd");
    var dialog_inner = document.getElementsByClassName("ktvdialog_text")[0];
    var okbtn_inner = document.getElementById("ktvdialog_innertext");
    var okbtn_cnt = document.getElementsByClassName("ktvdialog_button")[0];

    if ($dialog == null || $overlay == null) {
        return undefined;
    }

    if (dialog_inner == undefined || okbtn_inner == undefined || okbtn_cnt == undefined) {
        return undefined;
    }

    if (soundtype == "FLASHPLAYERSE") {
        mimicogch = false;
    }

    dialog_inner.innerHTML = dialogtext;
    okbtn_cnt.style.display = "block";
    $dialog.show();
    $overlay.show();
    okbtn_cnt.style.display = "none";

    if (showtransparentgradient) {
        $overlay.addClass('transparentgradient_ktv');
    } else {
        $overlay.removeClass('transparentgradient_ktv')
    }

    if (soundtype == "KTV_SND_PACK") {
        dialogSnd = document.getElementById("popup_ktv");
    } else if (soundtype == "FLASHPLAYERSE") {
        dialogSnd = document.getElementById("dialogsnd");
    }


    $overlay.fadeIn(300, function () {
        if (dialogSnd != null) {
            dialogSnd.play();
        }
        $dialog.css('transform', 'translate(-50%, -50%)');
    });

    return "OK";
}

function KTV_ShowDoubleBtnAlert(
    dialogtext,
    okbtntext,
    okbtnhref,
    canceltext,
    cancelhref,
    showtransparentgradient = true,
    soundtype = "KTV_SND_PACK",
    mimicogch = true,
    dowait = true,
    dialogclassname = ".ktvdialog_container",
    gradientclassname = '.gradientforktvdialog'
) {
    var $dialog = $(dialogclassname);
    var $overlay = $(gradientclassname);
    var dialog_inner = document.getElementsByClassName("ktvdialog_text")[0];
    var okbtn_inner = document.getElementById("ktvdialog_innertext");
    var cancelbtn_inner = document.getElementById("ktvdialog_innertext_cancel");
    var $okBtn = $('.ktv_btn_ok');
    var $cancelBtn = $('.ktv_btn_cancel');
    if (!$dialog.length || !$overlay.length) return;
    dialog_inner.innerHTML = dialogtext;
    okbtn_inner.innerHTML = okbtntext;
    cancelbtn_inner.innerHTML = canceltext;
    $dialog.show();
    $overlay.show();
    $("body").css({"overflow":"hidden"});
    if (showtransparentgradient) {$overlay.addClass('transparentgradient_ktv');}
    else {$overlay.removeClass('transparentgradient_ktv');}
    $dialog.css('transform', 'translate(-50%, -50%)');
    $okBtn.off('click').on('click', function (e) {
        e.preventDefault();
        ac(okbtnhref);
    });
    $cancelBtn.off('click').on('click', function (e) {
        e.preventDefault();
        ac(cancelhref);
    });
    $('.ktvdialog_button').off('mouseover').on('mouseover', function (e) {
        e.preventDefault();
        var audio = null;
        if (soundtype == "KTV_SND_PACK") {
            if (!mimicogch) {
                var audio = null;
            } else {
                var audio = document.getElementById("hvrsnd_ktv");
                audio.loop = false;
                audio.currentTime = 0;
                audio.play();
            }
        } else if (soundtype == "FLASHPLAYERSE") {
            audio = document.getElementById("hvrsnd");
            audio.loop = false;
            audio.currentTime = 0;
            audio.play();
        }
    })
    var sndinit;
    if (soundtype == "FLASHPLAYERSE") {sndinit = document.getElementById("dialogsnd");}
    else {sndinit = document.getElementById("ktv_popup")}
    if (sndinit) {
        sndinit.volume = 1.0;
        sndinit.currentTime = 0;
        sndinit.loop = false;
        sndinit.play();
    }
    function ac(target) {
        if (soundtype == "KTV_SND_PACK") {
            var snd = document.getElementById("selsnd_ktv");
            if (snd) {
                snd.currentTime = 0;
                snd.play();
            }
        } else if (soundtype == "FLASHPLAYERSE") {
            var snd = document.getElementById("selsnd");
            if (snd) {
                snd.currentTime = 0;
                snd.play();
            }
        }
        $dialog.css('transform', 'translate(-50%, -150%)');
        setTimeout(function () {
            $dialog.hide();
            $overlay.fadeOut(600);
            $("body").css({"overflow":"auto"});
            if (target && target !== "#") {
                window.location.href = target;
            }
        }, dowait?600:0);
    }
    return "OK";
}

function KTV_ShowDoubleBtnAlertWithOtherGradient(
    dialogtext,
    okbtntext,
    okbtnhref,
    canceltext,
    cancelhref,
    showtransparentgradient = true,
    soundtype = "KTV_SND_PACK",
    mimicogch = true,
    dowait = true,
    dialogclassname = ".ktvdialog_container",
    gradientclassname = '.othergradient'
) {
    var $dialog = $(dialogclassname);
    var $overlay = $(gradientclassname);
    var dialog_inner = document.getElementsByClassName("ktvdialog_text")[0];
    var okbtn_inner = document.getElementById("ktvdialog_innertext");
    var cancelbtn_inner = document.getElementById("ktvdialog_innertext_cancel");
    var $okBtn = $('.ktv_btn_ok');
    var $cancelBtn = $('.ktv_btn_cancel');
    if (!$dialog.length || !$overlay.length) return;
    dialog_inner.innerHTML = dialogtext;
    okbtn_inner.innerHTML = okbtntext;
    cancelbtn_inner.innerHTML = canceltext;
    $dialog.show();
    $overlay.show();
    $("body").css({"overflow":"hidden"});
    $overlay.addClass('othergradient')
    $dialog.css('transform', 'translate(-50%, -50%)');
    $okBtn.off('click').on('click', function (e) {
        e.preventDefault();
        ac(okbtnhref);
    });
    $cancelBtn.off('click').on('click', function (e) {
        e.preventDefault();
        ac(cancelhref);
    });
    $('.ktvdialog_button').off('mouseover').on('mouseover', function (e) {
        e.preventDefault();
        var audio = null;
        if (soundtype == "KTV_SND_PACK") {
            if (!mimicogch) {
                var audio = null;
            } else {
                var audio = document.getElementById("hvrsnd_ktv");
                audio.loop = false;
                audio.currentTime = 0;
                audio.play();
            }
        } else if (soundtype == "FLASHPLAYERSE") {
            audio = document.getElementById("hvrsnd");
            audio.loop = false;
            audio.currentTime = 0;
            audio.play();
        }
    })
    var sndinit;
    if (soundtype == "FLASHPLAYERSE") {sndinit = document.getElementById("dialogsnd");}
    else {sndinit = document.getElementById("ktv_popup")}
    if (sndinit) {
        sndinit.volume = 1.0;
        sndinit.currentTime = 0;
        sndinit.loop = false;
        sndinit.play();
    }
    function ac(target) {
        if (soundtype == "KTV_SND_PACK") {
            var snd = document.getElementById("selsnd_ktv");
            if (snd) {
                snd.currentTime = 0;
                snd.play();
            }
        } else if (soundtype == "FLASHPLAYERSE") {
            var snd = document.getElementById("selsnd");
            if (snd) {
                snd.currentTime = 0;
                snd.play();
            }
        }
        $dialog.css('transform', 'translate(-50%, -150%)');
        setTimeout(function () {
            $dialog.hide();
            $overlay.fadeOut(600);
            $("body").css({"overflow":"auto"});
            if (target && target !== "#") {
                window.location.href = target;
            }
        }, dowait?600:0);
    }
    return "OK";
}

function initOtherDialog() {
    HEAD = document.getElementsByTagNameNS("http://www.w3.org/1999/xhtml","head")[0]
    HEAD.innerHTML += `\n    <link rel="stylesheet" type="text/css" href="/css/newdialog.css" id="newdialog" />`
}
function deInitOtherDialog() {
    el = document.getElementById("newdialog")
    if (el) { el.remove(); }
}

function changedialogcss(newdialog=false) {
    if (!newdialog) {
        deInitOtherDialog()
        document.getElementById("ytgradientEU").src = "/images/DialogBg.png";
        var dialog = document.getElementsByClassName("dialognew")[0];
        dialog.classList = "ktvdialog";
        dialog.src = "/images/Dialog.png";
        var savemain = document.getElementById("newdialog_savemain")
        if (savemain) {
            savemain.id = "ktvdialog_save_main";
            savemain.classList = "ktvdialog_text";
        };
        var btn = document.querySelectorAll(".ktvdialog_button");
        btn.forEach((Btn)=>{Btn.className = "ktvdialog_button";})
        var btnOk = document.querySelectorAll(".newdialog_btn_ok");
        if (btnOk.length>0) {
            btnOk.forEach((f)=>{f.classList="ktvdialog_button ktv_btn_ok"})
        }
        var btnCancel = document.querySelectorAll(".newdialog_btn_cancel");
        if (btnCancel.length>0) {
            btnCancel.forEach((f)=>{f.classList="ktvdialog_button ktv_btn_cancel"});
        }
    } else {
        initOtherDialog();
        document.getElementById("ytgradientEU").src = "/images/bgdialognew.png"
        var ktvdialog = document.getElementsByClassName("ktvdialog")[0];
        ktvdialog.classList = "dialognew";
        ktvdialog.src = "/images/dialognew.png";
        var dialogtext = document.getElementsByClassName("ktvdialog_text")[0];
        dialogtext.classList = "ktvdialog_text newdialogtext";
        dialogtext.id = "newdialog_savemain";
        var btn = document.querySelectorAll(".ktvdialog_button");
        btn.forEach((Btn)=>{Btn.className = "ktvdialog_button newdialog_button";})
        var btnOk = document.querySelectorAll(".ktv_btn_ok");
        if (btnOk.length>0) {
            btnOk.forEach((f)=>{f.classList="ktvdialog_button newdialog_btn_ok newdialog_button"})
        }
        var btnCancel = document.querySelectorAll(".ktv_btn_cancel");
        if (btnCancel.length>0) {
            btnCancel.forEach((f)=>{f.classList="ktvdialog_button newdialog_button newdialog_btn_cancel"});
        }
    }
}

/*
    <div class="gradientforktvdialog" id="gradientktv" style="display: none;"></div>
    <div class="othergradient" id="gradientktvOTHER" style="display: none;" draggable="false"><img src="/images/bgdialognew.png" id="ytgradientEU" draggable="false" style="position:fixed;top:0;left:0;opacity:0.7;z-index:1001;width:100vw;height:100vh"/></div>
    <div class="ktvdialog_container" id="ktvdialogcontaining" style="display: none;">
        <img src="/images/dialognew.png" class="dialognew" draggable="false" />
        <div class="ktvdialog_text newdialogtext" id="newdialog_savemain" draggable="false"></div>
        <a href class="ktvdialog_button newdialog_button" style="display: none;" hidden="hidden" draggable="false">
            <span id="ktvdialog_innertext"></span>
            <a class="ktvdialog_button newdialog_button newdialog_btn_ok">
                <span id="ktvdialog_innertext"></span>
            </a>
            <a class="ktvdialog_button newdialog_button newdialog_btn_cancel">
                <span id="ktvdialog_innertext_cancel"></span>
            </a>
        </a>
    </div>
    <div class="othergradient" id="gradientktvOTHER" style="display: none;"><img src="/images/DialogBg.png" id="ytgradientEU" style="position:fixed;top:0;left:0;opacity:0.7;z-index:1001;width:100vw;height:100vh"/></div>
    <div class="gradientforktvdialog" id="gradientktv" style="display: none;"></div>
    <div class="ktvdialog_container" id="ktvdialogcontaining" style="display: none;">
        <img src="/images/Dialog.png" class="ktvdialog" draggable="false" />
        <div class="ktvdialog_text" id="ktvdialog_save_main" draggable="false"></div>
        <a href class="ktvdialog_button" style="display: none;" hidden="hidden" draggable="false">
            <span id="ktvdialog_innertext"></span>
        </a>
        <a class="ktvdialog_button ktv_btn_ok">
            <span id="ktvdialog_innertext"></span>
        </a>
        <a class="ktvdialog_button ktv_btn_cancel">
            <span id="ktvdialog_innertext_cancel"></span>
        </a>
    </div>
*/
function checkdialog(type, snd_type, dowait) {
    if (type == "PERSISTANT") {
        KTV_ShowPersistentAlert("dialogtext", false, snd_type, true);
    } else if (type == "NORMAL") {
        KTV_ShowAlert("dialogtext", "dialogbtntext", "javascript:void(0);", '', false, snd_type, true, dowait);
    } else if (type == "DOUBLE") {
        KTV_ShowDoubleBtnAlert("dialogtext","okText","#","cancelText","#",true,snd_type,true,dowait)
    } else {
        return undefined;
    }
}
document.addEventListener("DOMContentLoaded", function () {
    initFavicon("/images/favicon",20,200);
    if (location.href.indexOf("about") != -1 || location.href.indexOf("about.html") != -1) {
        initClock();
    }
})
function jumpTo(url,type="str") {
    var prot = url.substring(0,5);
    KTV_ShowDoubleBtnAlert("wait! you're about to go to <br>"+url+"<br>is this ok?","yeah sure",url,"nah","#",true,"FLASHPLAYERSE")
}
function jumpToWithOtherGradient(url,type="str") {
    var prot = url.substring(0,5);
    KTV_ShowDoubleBtnAlertWithOtherGradient("wait! you're about to go to <br>"+url+"<br>is this ok?","yeah sure",url,"nah","#",true,"FLASHPLAYERSE")
}
function jumpToWCancel(url,type="str") {
    var prot = url.substring(0,5);
    KTV_ShowDoubleBtnAlertWithCancel("you're about to go to <br>"+url+"<br>is this ok?","yeah sure",url,"nah","#",true,"FLASHPLAYERSE",true,true,".ktvdialog_container",".othergradient")
}
function nosite(u) {
    KTV_ShowDoubleBtnAlert("this site isn't up anymore. rip.","i don't care",u,"OK, go back","#",false,"FLASHPLAYERSE",false,true)
}

async function checkuptime() {
    const abort = new AbortController();
    const timeout = setTimeout(() => {
        abort.abort("timeout exceeded");
        return false;
    }, 10000);
    showSpinnerWithoutBackground();
    try {
        const resp = await fetch("https://api.idkwhereisthis.name/cgi-bin/rc24tag.cgi", {signal:abort.signal,headers:apiHeaders});
        clearTimeout(timeout);
        if (parseInt(resp.status) == parseInt("200")) {
            imgsrc = await resp.text()
            return true;
        }
        return false;
    } catch (e) {
        return false;
    }
}
async function checktop5tracks() {
    const abort = new AbortController();
    const timeout = setTimeout(() => {
        abort.abort("timeout exceeded");
        return false;
    }, 20000);
    try {
        const response = await fetch('https://api.idkwhereisthis.name/api/spotify/top.php', {signal:abort.signal,headers:apiHeaders});
        if (!response.ok) {
            console.error(`api error::${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        if (error.name === 'AbortError') {
            console.error('timed out/aborted');
        } else {
            console.error('error::', error);
        }
        return [];
    } finally {
        clearTimeout(timeout);
    }
}

function rendererrorJSON() {
    const container = document.getElementById("topsongs");
    const maindiv = document.getElementById("songs");
    container.replaceChildren();
    maindiv.innerHTML = "<span style=\"color:red !important\">this is where songs i listen to would show up, but apparently the API returned an error... sorry!!</span>";
    document.getElementById("cacheError").remove();
    document.getElementById("dynbr").remove();
}

function rendertracksJSON(tracks) {
    const container = document.getElementById('topsongs');
    container.replaceChildren();
    if (tracks) {
        document.getElementById("Amount").innerText = tracks.amount;
    }
    tracks.tracks.forEach(track => {
        const maindiv = document.createElement('div');
        maindiv.className = 'track';
        const coverwrap = document.createElement('div');
        coverwrap.className = "coverwrap";
        const i_cover = document.createElement('img');
        i_cover.src = track.cover || '';
        i_cover.alt = track.album || 'album cover';
        i_cover.title = track.album || 'album cover';
        i_cover.draggable = false;
        const btnplay = document.createElement("button");
        btnplay.className = "coverplayicn";
        btnplay.type = "button";
        const icnplay = document.createElement("img");
        icnplay.src = "/images/play.png";
        icnplay.alt = "play";
        icnplay.title = "play";
        icnplay.draggable = false;
        btnplay.appendChild(icnplay);
        const spotifyLink = document.createElement('a');
        spotifyLink.className = "spotifylink";
        spotifyLink.href = track.spotify_url || '#';
        spotifyLink.target = '_blank';
        spotifyLink.rel = 'noopener noreferrer';
        spotifyLink.title = 'open in spotify';
        const logoimg = document.createElement('img');
        logoimg.className = 'logojump';
        logoimg.src = 'https://assets.idkwhereisthis.name/Spotify_Primary_Logo_RGB_Black.png';
        logoimg.style.cssText = "position:absolute;right:10px;bottom:10px;width:25px;height:25px;object-fit:contain;background:white;padding:3px;border-radius:50%;";
        const info = document.createElement('div');
        info.className = 'trackInfo';
        const h_title = document.createElement('h3');
        h_title.innerHTML = `${track.rank}. ${track.name}`;
        h_title.style.fontSize = "22px";
        h_title.title = track.name;
        const p_artist = document.createElement('p');
        p_artist.style.fontSize = "18px";
        p_artist.textContent = track.artist;
        p_artist.title = track.artist;
        const p_playcount = document.createElement('p');
        p_playcount.style.fontSize = "14px";
        coverwrap.append(i_cover,btnplay);
        coverwrap.appendChild(spotifyLink);
        spotifyLink.appendChild(logoimg);
        if (track.playcount === 1) {
            p_playcount.innerHTML = `played 1 time<BR><BR>`;
        } else {
            p_playcount.innerHTML = `played ${track.playcount} times<BR><BR>`;
        }
        info.append(h_title,p_artist,p_playcount);
        switch (parseInt(track.rank)) {
            case 1:
                maindiv.classList.add(`rank01`);
                break;
            case 2:
                maindiv.classList.add(`rank02`);
                break;
            case 3:
                maindiv.classList.add("rank03");
                break;
            default:
                break;
        }
        if (track.preview) {
            const audio = document.createElement('audio');
            audio.controls = false;
            audio.preload = 'none';
            audio.src = track.preview;
            btnplay.addEventListener('click',() => {
                if (audio.paused) {
                    document.querySelectorAll('#topsongs audio').forEach(moreaudio => {
                        if (moreaudio !== audio) {
                            moreaudio.pause();
                        }
                    });
                    audio.play().catch(error => {
                        console.error('Error:',error);
                    });
                } else {
                    audio.pause();
                }
            });
            audio.addEventListener("play", () => {
                icnplay.src = "/images/pause.png";
                icnplay.alt = "pause";
                icnplay.title = "pause";
                btnplay.classList.add("playing");
            });
            audio.addEventListener("pause", () => {
                icnplay.src = "/images/play.png";
                icnplay.alt = "play";
                icnplay.title = "play";
                btnplay.classList.remove("playing");
            });
            audio.addEventListener('ended',() => {
                icnplay.src = "/images/play.png";
                icnplay.alt = "play";
                icnplay.title = "play";
                btnplay.classList.remove("playing");
            });
            info.appendChild(audio);
        }
        maindiv.append(coverwrap,info,spotifyLink);
        container.appendChild(maindiv);
    });
    if (tracks.cached) {
        const cacheErr = document.getElementById("cacheError");
        const cacheDtt = new Date(tracks.cache_timestamp * 1000);
        const opt = {
            timeZone: "Europe/Rome",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        };
        const formatter = new Intl.DateTimeFormat("it-IT",opt);
        const cachedTime = formatter.format(cacheDtt);
        cacheErr.innerHTML = "<BR><span class=\"deftext\" style=\"font-size:21px !important;color:red\">an API error has occurred. using songs from " + cachedTime + "</span>";
    }
}
