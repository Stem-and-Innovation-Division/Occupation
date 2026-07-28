pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 669;
pubcoder.page.title = pubcoder.page.title || "11";
pubcoder.page.number = pubcoder.page.number || 11;
pubcoder.page.alias = pubcoder.page.alias || "";


var ua = navigator.userAgent.toLowerCase();
var touchDownEvent;
var touchUpEvent;
var isMobile;
var aigX = 0, aigY = 0;
var askAudioPermission = false;



/*
 * 
 * Init Action Lists
 *
 * 
 */
var obj709_onTap_activeActionGroupIndex = -1;
var obj709_onTap_runningActionsCount = 0;
var obj709_onTap_loopCount = 0;
var obj1307_onTap_activeActionGroupIndex = -1;
var obj1307_onTap_runningActionsCount = 0;
var obj1307_onTap_loopCount = 0;
var obj678_onTap_activeActionGroupIndex = -1;
var obj678_onTap_runningActionsCount = 0;
var obj678_onTap_loopCount = 0;
var obj696_onTap_activeActionGroupIndex = -1;
var obj696_onTap_runningActionsCount = 0;
var obj696_onTap_loopCount = 0;
var obj684_onTap_activeActionGroupIndex = -1;
var obj684_onTap_runningActionsCount = 0;
var obj684_onTap_loopCount = 0;
var obj687_onTap_activeActionGroupIndex = -1;
var obj687_onTap_runningActionsCount = 0;
var obj687_onTap_loopCount = 0;
var obj690_onTap_activeActionGroupIndex = -1;
var obj690_onTap_runningActionsCount = 0;
var obj690_onTap_loopCount = 0;

/*
 * 
 * Init SCCounter
 *
 * 
 */
 

 $(window).on(PubCoder.Events.PageLoad, function(){
	window.eventObj = {};
	/*
	 * 
	 * Init SCAnimation
	 * 
	 * 
	 */
	

	/*
	 *
	 *   Init Shake
	 *
	 */
	window.addEventListener('shake', function () {
		
	}, false);
	
	/*
	 *
	 *   Init Masked Images
	 *
	 */
	 

 	/*
	 * 
	 * Init SCPhotogallery
	 * 
	 * 
	 */
	

 	/*
	 * 
	 * Init SCQuizMulti
	 * 
	 * 
	 */
	

 	/*
	 * 
	 * Init SCDrawer
	 * 
	 * 
	 */
	
    
 	/*
	 * 
	 * Init SCWPanZoom
	 * 
	 * 
	 */
	
    
 	/*
	 * 
	 * Init SCWMemoryGame
	 * 
	 * 
	 */
	

	/*
	 * 
	 * Init SCCrosswords
	 * 
	 * 
	 */
	

	/*
	 * 
	 * Init SCFillInTheGaps
	 * 
	 * 
	 */
	

	/*
	 * 
	 * Init SCTrueFalse
	 * 
	 * 
	 */
	
	
	/*
	 *
	 * Init SCMatchWordWithPicture
	 *
	 *
	 */
	
(function () {
	const objId = "obj712";

	const config = {
		appdata: {
			pairs: [
    {
        "index": 0,
        "word": "Maize",
        "picture": "../images/1.Maize-.jpg"
    },
    {
        "index": 1,
        "word": "Stethoscope ",
        "picture": "../images/seterscop.png"
    },
    {
        "index": 2,
        "word": "Spade",
        "picture": "../images/spade.png"
    },
    {
        "index": 3,
        "word": "Handset",
        "picture": "../images/handset.png"
    }
]
,
			checksum: "E1070C8470D7629CE36235FBFF70296C",
			assessmentID: "matchWordWithPicture712",
			assessmentCategory: ""
		},
		options: {
			title: "",
			randomPairsToDisplay: 0,
			wordsPosition: "bottom",
			revealCorrectMatches: true,
			autosave: true
		}
	};

	var controller = new SCMatchWordWithPicture(objId, config);
	pubcoder.controllers.SCMatchWordWithPicture = pubcoder.controllers.SCMatchWordWithPicture || {};
	pubcoder.controllers.SCMatchWordWithPicture[objId] = controller;
	pubcoder.controllers.all[objId] = controller;
})();

	/*
	 *
	 * Init SCEditableText
	 *
	 *
	 */
	



	if(! navigator.userAgent.match(/PubCoderHelper/i)) {
		/*
		 *
	 	 *   Action Groups
	 	 *
	 	 */
		
obj709_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj709_onTap_activeActionGroupIndex = -1;
		$("#obj709").trigger("obj709_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 709) {
				console.warn("de-queueing event obj709." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj709").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj709_onTap_activeActionGroupIndex = 0;
	





























//	action: Run JavaScript
runjs_722();
function runjs_722() {
	window.obj709_onTap_runningActionsCount = obj709_onTap_runningActionsCount + 1;


	pubcoder.controllers.SCMatchWordWithPicture["obj712"].reset(); 
	
	setTimeout(function() {
		window.obj709_onTap_runningActionsCount = window.obj709_onTap_runningActionsCount - 1;

if (window.obj709_onTap_runningActionsCount < 0) {
	window.obj709_onTap_runningActionsCount = 0;
} else if (window.obj709_onTap_runningActionsCount == 0) {
	obj709_onTap_actionGroup1();
}
	}, 1);
}

















};
obj709_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj709_onTap_activeActionGroupIndex = -1;
		$("#obj709").trigger("obj709_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 709) {
				console.warn("de-queueing event obj709." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj709").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj709_onTap_activeActionGroupIndex = 1;
	














































};
obj1307_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1307_onTap_activeActionGroupIndex = -1;
		$("#obj1307").trigger("obj1307_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1307) {
				console.warn("de-queueing event obj1307." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1307").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1307_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1309();
function goToPage_1309() {
	window.obj1307_onTap_runningActionsCount = obj1307_onTap_runningActionsCount + 1;

	$("#anchor85")[0].click();
	window.obj1307_onTap_runningActionsCount = window.obj1307_onTap_runningActionsCount - 1;

if (window.obj1307_onTap_runningActionsCount < 0) {
	window.obj1307_onTap_runningActionsCount = 0;
} else if (window.obj1307_onTap_runningActionsCount == 0) {
	obj1307_onTap_actionGroup1();
}
}













































};
obj1307_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1307_onTap_activeActionGroupIndex = -1;
		$("#obj1307").trigger("obj1307_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1307) {
				console.warn("de-queueing event obj1307." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1307").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1307_onTap_activeActionGroupIndex = 1;
	














































};
obj678_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj678_onTap_activeActionGroupIndex = -1;
		$("#obj678").trigger("obj678_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 678) {
				console.warn("de-queueing event obj678." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj678").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj678_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_680();
function goToPage_680() {
	window.obj678_onTap_runningActionsCount = obj678_onTap_runningActionsCount + 1;

	$("#anchor86")[0].click();
	window.obj678_onTap_runningActionsCount = window.obj678_onTap_runningActionsCount - 1;

if (window.obj678_onTap_runningActionsCount < 0) {
	window.obj678_onTap_runningActionsCount = 0;
} else if (window.obj678_onTap_runningActionsCount == 0) {
	obj678_onTap_actionGroup1();
}
}













































};
obj678_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj678_onTap_activeActionGroupIndex = -1;
		$("#obj678").trigger("obj678_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 678) {
				console.warn("de-queueing event obj678." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj678").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj678_onTap_activeActionGroupIndex = 1;
	














































};
obj696_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj696_onTap_activeActionGroupIndex = -1;
		$("#obj696").trigger("obj696_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 696) {
				console.warn("de-queueing event obj696." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj696").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj696_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj703 
hide_699();
function hide_699() {
	var selector = "#obj703";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj696_onTap_runningActionsCount = obj696_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj696_onTap_runningActionsCount = window.obj696_onTap_runningActionsCount - 1;

if (window.obj696_onTap_runningActionsCount < 0) {
	window.obj696_onTap_runningActionsCount = 0;
} else if (window.obj696_onTap_runningActionsCount == 0) {
	obj696_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_699(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj696_onTap_runningActionsCount = window.obj696_onTap_runningActionsCount - 1;

if (window.obj696_onTap_runningActionsCount < 0) {
	window.obj696_onTap_runningActionsCount = 0;
} else if (window.obj696_onTap_runningActionsCount == 0) {
	obj696_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj696 
hide_700();
function hide_700() {
	var selector = "#obj696";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj696_onTap_runningActionsCount = obj696_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj696_onTap_runningActionsCount = window.obj696_onTap_runningActionsCount - 1;

if (window.obj696_onTap_runningActionsCount < 0) {
	window.obj696_onTap_runningActionsCount = 0;
} else if (window.obj696_onTap_runningActionsCount == 0) {
	obj696_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_700(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj696_onTap_runningActionsCount = window.obj696_onTap_runningActionsCount - 1;

if (window.obj696_onTap_runningActionsCount < 0) {
	window.obj696_onTap_runningActionsCount = 0;
} else if (window.obj696_onTap_runningActionsCount == 0) {
	obj696_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj690
(function(){
	window.obj696_onTap_runningActionsCount = obj696_onTap_runningActionsCount + 1;


	var selector = "#obj690";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj696_onTap_runningActionsCount = window.obj696_onTap_runningActionsCount - 1;

if (window.obj696_onTap_runningActionsCount < 0) {
	window.obj696_onTap_runningActionsCount = 0;
} else if (window.obj696_onTap_runningActionsCount == 0) {
	obj696_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj696_onTap_runningActionsCount = window.obj696_onTap_runningActionsCount - 1;

if (window.obj696_onTap_runningActionsCount < 0) {
	window.obj696_onTap_runningActionsCount = 0;
} else if (window.obj696_onTap_runningActionsCount == 0) {
	obj696_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj703 
stopMovie_698();
function stopMovie_698() {
	window.obj696_onTap_runningActionsCount = obj696_onTap_runningActionsCount + 1;

	var myVideo = $("#obj703")[0];
	myVideo.pause();
	window.obj696_onTap_runningActionsCount = window.obj696_onTap_runningActionsCount - 1;

if (window.obj696_onTap_runningActionsCount < 0) {
	window.obj696_onTap_runningActionsCount = 0;
} else if (window.obj696_onTap_runningActionsCount == 0) {
	obj696_onTap_actionGroup1();
}
}




































};
obj696_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj696_onTap_activeActionGroupIndex = -1;
		$("#obj696").trigger("obj696_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 696) {
				console.warn("de-queueing event obj696." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj696").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj696_onTap_activeActionGroupIndex = 1;
	














































};
obj684_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj684_onTap_activeActionGroupIndex = -1;
		$("#obj684").trigger("obj684_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 684) {
				console.warn("de-queueing event obj684." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj684").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj684_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_686();
function goToPage_686() {
	window.obj684_onTap_runningActionsCount = obj684_onTap_runningActionsCount + 1;

	$("#anchor87")[0].click();
	window.obj684_onTap_runningActionsCount = window.obj684_onTap_runningActionsCount - 1;

if (window.obj684_onTap_runningActionsCount < 0) {
	window.obj684_onTap_runningActionsCount = 0;
} else if (window.obj684_onTap_runningActionsCount == 0) {
	obj684_onTap_actionGroup1();
}
}













































};
obj684_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj684_onTap_activeActionGroupIndex = -1;
		$("#obj684").trigger("obj684_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 684) {
				console.warn("de-queueing event obj684." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj684").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj684_onTap_activeActionGroupIndex = 1;
	














































};
obj687_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj687_onTap_activeActionGroupIndex = -1;
		$("#obj687").trigger("obj687_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 687) {
				console.warn("de-queueing event obj687." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj687").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj687_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_689();
function goToPage_689() {
	window.obj687_onTap_runningActionsCount = obj687_onTap_runningActionsCount + 1;

	$("#anchor88")[0].click();
	window.obj687_onTap_runningActionsCount = window.obj687_onTap_runningActionsCount - 1;

if (window.obj687_onTap_runningActionsCount < 0) {
	window.obj687_onTap_runningActionsCount = 0;
} else if (window.obj687_onTap_runningActionsCount == 0) {
	obj687_onTap_actionGroup1();
}
}













































};
obj687_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj687_onTap_activeActionGroupIndex = -1;
		$("#obj687").trigger("obj687_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 687) {
				console.warn("de-queueing event obj687." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj687").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj687_onTap_activeActionGroupIndex = 1;
	














































};
obj690_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj690_onTap_activeActionGroupIndex = -1;
		$("#obj690").trigger("obj690_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 690) {
				console.warn("de-queueing event obj690." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj690").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj690_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj703
(function(){
	window.obj690_onTap_runningActionsCount = obj690_onTap_runningActionsCount + 1;


	var selector = "#obj703";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj690_onTap_runningActionsCount = window.obj690_onTap_runningActionsCount - 1;

if (window.obj690_onTap_runningActionsCount < 0) {
	window.obj690_onTap_runningActionsCount = 0;
} else if (window.obj690_onTap_runningActionsCount == 0) {
	obj690_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj690_onTap_runningActionsCount = window.obj690_onTap_runningActionsCount - 1;

if (window.obj690_onTap_runningActionsCount < 0) {
	window.obj690_onTap_runningActionsCount = 0;
} else if (window.obj690_onTap_runningActionsCount == 0) {
	obj690_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj690_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj690_onTap_activeActionGroupIndex = -1;
		$("#obj690").trigger("obj690_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 690) {
				console.warn("de-queueing event obj690." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj690").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj690_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj703 
playMovie_693();
function playMovie_693() {
	window.obj690_onTap_runningActionsCount = obj690_onTap_runningActionsCount + 1;

	var myVideo = $("#obj703")[0];
	var playFromBeginning = true;
	var waitForCompletion = false;
	var doFullscreen = false;
	if (playFromBeginning) myVideo.currentTime = 0;
	myVideo.play();
	try {
		if (doFullscreen) {
			function scheduleFullscreen(msec, tries) {
				if (typeof(tries) === "undefined") {
					tries = 1;
				} else if (tries > 5) return;

				var fn;
				if (myVideo.requestFullscreen) {
					console.warn("requestFullscreen;");
					fn = myVideo.requestFullscreen;
				} else if (myVideo.mozRequestFullScreen) {
					console.warn("mozRequestFullScreen;");
					fn = myVideo.mozRequestFullScreen;
				} else if (myVideo.webkitRequestFullscreen) {
					console.warn("webkitRequestFullscreen;");
					fn = myVideo.webkitRequestFullscreen;
				} else if (myVideo.msRequestFullscreen) {
					console.warn("msRequestFullscreen;");
					fn = myVideo.msRequestFullscreen;
				} else if (myVideo.webkitEnterFullscreen) {
					console.warn("webkitEnterFullscreen");
					fn = myVideo.webkitEnterFullscreen
				} else {
					console.warn("no fullscreen support");
					return;
				}
				if (fn == myVideo.webkitEnterFullscreen) {
					try {
						fn.call(myVideo);
					} catch (error) {
						scheduleFullscreen(1000, tries++);
					}
				} else {
					fn.call(myVideo).catch(function (err) { scheduleFullscreen(1000, tries++); });
				}
			}
			scheduleFullscreen(0);
		}
	} catch (error) {
		// do nothing, just don't go fullscreen
	}
	if (waitForCompletion) {
		var actionEnded = function() {
			this.removeEventListener('pause',arguments.callee,false);
			this.removeEventListener('ended',arguments.callee,false);
		    window.obj690_onTap_runningActionsCount = window.obj690_onTap_runningActionsCount - 1;

if (window.obj690_onTap_runningActionsCount < 0) {
	window.obj690_onTap_runningActionsCount = 0;
} else if (window.obj690_onTap_runningActionsCount == 0) {
	obj690_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj690_onTap_runningActionsCount = window.obj690_onTap_runningActionsCount - 1;

if (window.obj690_onTap_runningActionsCount < 0) {
	window.obj690_onTap_runningActionsCount = 0;
} else if (window.obj690_onTap_runningActionsCount == 0) {
	obj690_onTap_actionGroup2();
}
	}
}






































};
obj690_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj690_onTap_activeActionGroupIndex = -1;
		$("#obj690").trigger("obj690_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 690) {
				console.warn("de-queueing event obj690." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj690").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj690_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj690 
hide_694();
function hide_694() {
	var selector = "#obj690";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj690_onTap_runningActionsCount = obj690_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj690_onTap_runningActionsCount = window.obj690_onTap_runningActionsCount - 1;

if (window.obj690_onTap_runningActionsCount < 0) {
	window.obj690_onTap_runningActionsCount = 0;
} else if (window.obj690_onTap_runningActionsCount == 0) {
	obj690_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_694(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj690_onTap_runningActionsCount = window.obj690_onTap_runningActionsCount - 1;

if (window.obj690_onTap_runningActionsCount < 0) {
	window.obj690_onTap_runningActionsCount = 0;
} else if (window.obj690_onTap_runningActionsCount == 0) {
	obj690_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj690_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj690_onTap_activeActionGroupIndex = -1;
		$("#obj690").trigger("obj690_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 690) {
				console.warn("de-queueing event obj690." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj690").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj690_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj696
(function(){
	window.obj690_onTap_runningActionsCount = obj690_onTap_runningActionsCount + 1;


	var selector = "#obj696";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj690_onTap_runningActionsCount = window.obj690_onTap_runningActionsCount - 1;

if (window.obj690_onTap_runningActionsCount < 0) {
	window.obj690_onTap_runningActionsCount = 0;
} else if (window.obj690_onTap_runningActionsCount == 0) {
	obj690_onTap_actionGroup4();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj690_onTap_runningActionsCount = window.obj690_onTap_runningActionsCount - 1;

if (window.obj690_onTap_runningActionsCount < 0) {
	window.obj690_onTap_runningActionsCount = 0;
} else if (window.obj690_onTap_runningActionsCount == 0) {
	obj690_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj690_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj690_onTap_activeActionGroupIndex = -1;
		$("#obj690").trigger("obj690_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 690) {
				console.warn("de-queueing event obj690." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj690").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj690_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		






























































/*
 *
 *   obj709: Event Touch Down
 *
 */

$("#obj709").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj709_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj709_onTap is still running");
	return;
}
var obj709_onTap_runningActionsCount = 0;
var obj709_onTap_loopCount = 0;
obj709_onTap_actionGroup0();
});





































/*
 *
 *   obj1307: Event Touch Down
 *
 */

$("#obj1307").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1307_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1307_onTap is still running");
	return;
}
var obj1307_onTap_runningActionsCount = 0;
var obj1307_onTap_loopCount = 0;
obj1307_onTap_actionGroup0();
});


















/*
 *
 *   obj678: Event Touch Down
 *
 */

$("#obj678").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj678_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj678_onTap is still running");
	return;
}
var obj678_onTap_runningActionsCount = 0;
var obj678_onTap_loopCount = 0;
obj678_onTap_actionGroup0();
});





































/*
 *
 *   obj696: Event Touch Down
 *
 */

$("#obj696").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj696_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj696_onTap is still running");
	return;
}
var obj696_onTap_runningActionsCount = 0;
var obj696_onTap_loopCount = 0;
obj696_onTap_actionGroup0();
});


















/*
 *
 *   obj684: Event Touch Down
 *
 */

$("#obj684").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj684_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj684_onTap is still running");
	return;
}
var obj684_onTap_runningActionsCount = 0;
var obj684_onTap_loopCount = 0;
obj684_onTap_actionGroup0();
});


















/*
 *
 *   obj687: Event Touch Down
 *
 */

$("#obj687").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj687_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj687_onTap is still running");
	return;
}
var obj687_onTap_runningActionsCount = 0;
var obj687_onTap_loopCount = 0;
obj687_onTap_actionGroup0();
});


















/*
 *
 *   obj690: Event Touch Down
 *
 */

$("#obj690").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj690_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj690_onTap is still running");
	return;
}
var obj690_onTap_runningActionsCount = 0;
var obj690_onTap_loopCount = 0;
obj690_onTap_actionGroup0();
});














		
		
		/*
		 *
	 	 *  Page is ready to be played
	 	 *
	 	 */
		XPUB.ready();
	 }
});

$(window).on(pubcoder.events.pagePlay, function() {
	$(window).trigger(pubcoder.events.pageReady);
	if (pubcoder.isInteractionObserverSupported) {
		var ob = new IntersectionObserver(function(entries) {
			$(entries).each(function (index, entry) {
				if (entry.isIntersecting) {
					$(entry.target).trigger(pubcoder.events.appear);
				} else {
					$(entry.target).trigger(pubcoder.events.disappear);
				}
			});
		}, {
			root: null,
			rootMargin: "0px",
			threshold: 0
		});
		$(".SCView").each(function (i, el) {
			ob.observe(el);
		});	
	}
	
$("#obj1351").trigger('SCEventShow');
$("#obj712").trigger('SCEventShow');
$("#obj709").trigger('SCEventShow');
$("#obj673").trigger('SCEventShow');
$("#obj1307").trigger('SCEventShow');
$("#obj678").trigger('SCEventShow');
$("#obj681").trigger('SCEventShow');
$("#obj684").trigger('SCEventShow');
$("#obj687").trigger('SCEventShow');
$("#obj690").trigger('SCEventShow');
	

});