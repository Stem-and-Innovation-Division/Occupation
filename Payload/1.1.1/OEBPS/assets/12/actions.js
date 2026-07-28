pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 596;
pubcoder.page.title = pubcoder.page.title || "12";
pubcoder.page.number = pubcoder.page.number || 12;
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
var obj1310_onTap_activeActionGroupIndex = -1;
var obj1310_onTap_runningActionsCount = 0;
var obj1310_onTap_loopCount = 0;
var obj605_onTap_activeActionGroupIndex = -1;
var obj605_onTap_runningActionsCount = 0;
var obj605_onTap_loopCount = 0;
var obj623_onTap_activeActionGroupIndex = -1;
var obj623_onTap_runningActionsCount = 0;
var obj623_onTap_loopCount = 0;
var obj617_onTap_activeActionGroupIndex = -1;
var obj617_onTap_runningActionsCount = 0;
var obj617_onTap_loopCount = 0;
var obj614_onTap_activeActionGroupIndex = -1;
var obj614_onTap_runningActionsCount = 0;
var obj614_onTap_loopCount = 0;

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
	
(function (){
	const objId = "#obj639";

	const options = {
    quiz: [{"answers":[{"choice":"obj639_1_1_1","correct":false},{"choice":"obj639_1_1_2","correct":true},{"choice":"obj639_1_1_3","correct":false},{"choice":"obj639_1_1_4","correct":false}],"question":"obj639_1_1"},{"answers":[{"choice":"obj639_1_2_1","correct":false},{"choice":"obj639_1_2_2","correct":false},{"choice":"obj639_1_2_3","correct":false},{"choice":"obj639_1_2_4","correct":true}],"question":"obj639_1_2"},{"answers":[{"choice":"obj639_1_3_1","correct":false},{"choice":"obj639_1_3_2","correct":true},{"choice":"obj639_1_3_3","correct":false},{"choice":"obj639_1_3_4","correct":false}],"question":"obj639_1_3"},{"answers":[{"choice":"obj639_1_4_1","correct":false},{"choice":"obj639_1_4_2","correct":false},{"choice":"obj639_1_4_3","correct":false},{"choice":"obj639_1_4_4","correct":true}],"question":"obj639_1_4"},{"answers":[{"choice":"obj639_1_5_1","correct":false},{"choice":"obj639_1_5_2","correct":false},{"choice":"obj639_1_5_3","correct":true},{"choice":"obj639_1_5_4","correct":false}],"question":"obj639_1_5"}],
    assessmentID: "quiz639",
    assessmentCategory: "",
    
    uncompletedMessage: "Missing Answers!",
    perfectMessage: "Perfect!",
    mode: "ask-all",
    layout: "paged",
    numberOfQuestionsToAsk: 5,
    showMissed: true,
    enableReset: true,
    autosave: false,
    correctAnswerAccessibilityLabel: "(Correct Answer)",
    wrongAnswerAccessibilityLabel: "(Wrong Answer)",
    missingAnswerAccessibilityLabel: "(Missing Answer)"
	};

	var controller = new SCQuiz(objId, options);
	pubcoder.controllers.SCQuiz = pubcoder.controllers.SCQuiz || {};
	pubcoder.controllers.SCQuiz[objId] = controller;
	pubcoder.controllers.all[objId] = controller;
})();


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
		
obj1310_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1310_onTap_activeActionGroupIndex = -1;
		$("#obj1310").trigger("obj1310_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1310) {
				console.warn("de-queueing event obj1310." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1310").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1310_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1312();
function goToPage_1312() {
	window.obj1310_onTap_runningActionsCount = obj1310_onTap_runningActionsCount + 1;

	$("#anchor90")[0].click();
	window.obj1310_onTap_runningActionsCount = window.obj1310_onTap_runningActionsCount - 1;

if (window.obj1310_onTap_runningActionsCount < 0) {
	window.obj1310_onTap_runningActionsCount = 0;
} else if (window.obj1310_onTap_runningActionsCount == 0) {
	obj1310_onTap_actionGroup1();
}
}













































};
obj1310_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1310_onTap_activeActionGroupIndex = -1;
		$("#obj1310").trigger("obj1310_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1310) {
				console.warn("de-queueing event obj1310." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1310").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1310_onTap_activeActionGroupIndex = 1;
	














































};
obj605_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj605_onTap_activeActionGroupIndex = -1;
		$("#obj605").trigger("obj605_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 605) {
				console.warn("de-queueing event obj605." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj605").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj605_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_607();
function goToPage_607() {
	window.obj605_onTap_runningActionsCount = obj605_onTap_runningActionsCount + 1;

	$("#anchor91")[0].click();
	window.obj605_onTap_runningActionsCount = window.obj605_onTap_runningActionsCount - 1;

if (window.obj605_onTap_runningActionsCount < 0) {
	window.obj605_onTap_runningActionsCount = 0;
} else if (window.obj605_onTap_runningActionsCount == 0) {
	obj605_onTap_actionGroup1();
}
}













































};
obj605_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj605_onTap_activeActionGroupIndex = -1;
		$("#obj605").trigger("obj605_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 605) {
				console.warn("de-queueing event obj605." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj605").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj605_onTap_activeActionGroupIndex = 1;
	














































};
obj623_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj623_onTap_activeActionGroupIndex = -1;
		$("#obj623").trigger("obj623_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 623) {
				console.warn("de-queueing event obj623." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj623").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj623_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj630 
hide_626();
function hide_626() {
	var selector = "#obj630";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj623_onTap_runningActionsCount = obj623_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj623_onTap_runningActionsCount = window.obj623_onTap_runningActionsCount - 1;

if (window.obj623_onTap_runningActionsCount < 0) {
	window.obj623_onTap_runningActionsCount = 0;
} else if (window.obj623_onTap_runningActionsCount == 0) {
	obj623_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_626(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj623_onTap_runningActionsCount = window.obj623_onTap_runningActionsCount - 1;

if (window.obj623_onTap_runningActionsCount < 0) {
	window.obj623_onTap_runningActionsCount = 0;
} else if (window.obj623_onTap_runningActionsCount == 0) {
	obj623_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj623 
hide_627();
function hide_627() {
	var selector = "#obj623";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj623_onTap_runningActionsCount = obj623_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj623_onTap_runningActionsCount = window.obj623_onTap_runningActionsCount - 1;

if (window.obj623_onTap_runningActionsCount < 0) {
	window.obj623_onTap_runningActionsCount = 0;
} else if (window.obj623_onTap_runningActionsCount == 0) {
	obj623_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_627(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj623_onTap_runningActionsCount = window.obj623_onTap_runningActionsCount - 1;

if (window.obj623_onTap_runningActionsCount < 0) {
	window.obj623_onTap_runningActionsCount = 0;
} else if (window.obj623_onTap_runningActionsCount == 0) {
	obj623_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj617
(function(){
	window.obj623_onTap_runningActionsCount = obj623_onTap_runningActionsCount + 1;


	var selector = "#obj617";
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
					window.obj623_onTap_runningActionsCount = window.obj623_onTap_runningActionsCount - 1;

if (window.obj623_onTap_runningActionsCount < 0) {
	window.obj623_onTap_runningActionsCount = 0;
} else if (window.obj623_onTap_runningActionsCount == 0) {
	obj623_onTap_actionGroup1();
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
				window.obj623_onTap_runningActionsCount = window.obj623_onTap_runningActionsCount - 1;

if (window.obj623_onTap_runningActionsCount < 0) {
	window.obj623_onTap_runningActionsCount = 0;
} else if (window.obj623_onTap_runningActionsCount == 0) {
	obj623_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj630 
stopMovie_625();
function stopMovie_625() {
	window.obj623_onTap_runningActionsCount = obj623_onTap_runningActionsCount + 1;

	var myVideo = $("#obj630")[0];
	myVideo.pause();
	window.obj623_onTap_runningActionsCount = window.obj623_onTap_runningActionsCount - 1;

if (window.obj623_onTap_runningActionsCount < 0) {
	window.obj623_onTap_runningActionsCount = 0;
} else if (window.obj623_onTap_runningActionsCount == 0) {
	obj623_onTap_actionGroup1();
}
}




































};
obj623_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj623_onTap_activeActionGroupIndex = -1;
		$("#obj623").trigger("obj623_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 623) {
				console.warn("de-queueing event obj623." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj623").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj623_onTap_activeActionGroupIndex = 1;
	














































};
obj617_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj617_onTap_activeActionGroupIndex = -1;
		$("#obj617").trigger("obj617_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 617) {
				console.warn("de-queueing event obj617." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj617").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj617_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj630
(function(){
	window.obj617_onTap_runningActionsCount = obj617_onTap_runningActionsCount + 1;


	var selector = "#obj630";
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
					window.obj617_onTap_runningActionsCount = window.obj617_onTap_runningActionsCount - 1;

if (window.obj617_onTap_runningActionsCount < 0) {
	window.obj617_onTap_runningActionsCount = 0;
} else if (window.obj617_onTap_runningActionsCount == 0) {
	obj617_onTap_actionGroup1();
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
				window.obj617_onTap_runningActionsCount = window.obj617_onTap_runningActionsCount - 1;

if (window.obj617_onTap_runningActionsCount < 0) {
	window.obj617_onTap_runningActionsCount = 0;
} else if (window.obj617_onTap_runningActionsCount == 0) {
	obj617_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj617_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj617_onTap_activeActionGroupIndex = -1;
		$("#obj617").trigger("obj617_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 617) {
				console.warn("de-queueing event obj617." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj617").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj617_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj630 
playMovie_620();
function playMovie_620() {
	window.obj617_onTap_runningActionsCount = obj617_onTap_runningActionsCount + 1;

	var myVideo = $("#obj630")[0];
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
		    window.obj617_onTap_runningActionsCount = window.obj617_onTap_runningActionsCount - 1;

if (window.obj617_onTap_runningActionsCount < 0) {
	window.obj617_onTap_runningActionsCount = 0;
} else if (window.obj617_onTap_runningActionsCount == 0) {
	obj617_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj617_onTap_runningActionsCount = window.obj617_onTap_runningActionsCount - 1;

if (window.obj617_onTap_runningActionsCount < 0) {
	window.obj617_onTap_runningActionsCount = 0;
} else if (window.obj617_onTap_runningActionsCount == 0) {
	obj617_onTap_actionGroup2();
}
	}
}






































};
obj617_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj617_onTap_activeActionGroupIndex = -1;
		$("#obj617").trigger("obj617_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 617) {
				console.warn("de-queueing event obj617." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj617").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj617_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj617 
hide_621();
function hide_621() {
	var selector = "#obj617";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj617_onTap_runningActionsCount = obj617_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj617_onTap_runningActionsCount = window.obj617_onTap_runningActionsCount - 1;

if (window.obj617_onTap_runningActionsCount < 0) {
	window.obj617_onTap_runningActionsCount = 0;
} else if (window.obj617_onTap_runningActionsCount == 0) {
	obj617_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_621(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj617_onTap_runningActionsCount = window.obj617_onTap_runningActionsCount - 1;

if (window.obj617_onTap_runningActionsCount < 0) {
	window.obj617_onTap_runningActionsCount = 0;
} else if (window.obj617_onTap_runningActionsCount == 0) {
	obj617_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj617_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj617_onTap_activeActionGroupIndex = -1;
		$("#obj617").trigger("obj617_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 617) {
				console.warn("de-queueing event obj617." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj617").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj617_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj623
(function(){
	window.obj617_onTap_runningActionsCount = obj617_onTap_runningActionsCount + 1;


	var selector = "#obj623";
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
					window.obj617_onTap_runningActionsCount = window.obj617_onTap_runningActionsCount - 1;

if (window.obj617_onTap_runningActionsCount < 0) {
	window.obj617_onTap_runningActionsCount = 0;
} else if (window.obj617_onTap_runningActionsCount == 0) {
	obj617_onTap_actionGroup4();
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
				window.obj617_onTap_runningActionsCount = window.obj617_onTap_runningActionsCount - 1;

if (window.obj617_onTap_runningActionsCount < 0) {
	window.obj617_onTap_runningActionsCount = 0;
} else if (window.obj617_onTap_runningActionsCount == 0) {
	obj617_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj617_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj617_onTap_activeActionGroupIndex = -1;
		$("#obj617").trigger("obj617_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 617) {
				console.warn("de-queueing event obj617." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj617").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj617_onTap_activeActionGroupIndex = 4;
	














































};
obj614_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj614_onTap_activeActionGroupIndex = -1;
		$("#obj614").trigger("obj614_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 614) {
				console.warn("de-queueing event obj614." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj614").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj614_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_616();
function goToPage_616() {
	window.obj614_onTap_runningActionsCount = obj614_onTap_runningActionsCount + 1;

	$("#anchor92")[0].click();
	window.obj614_onTap_runningActionsCount = window.obj614_onTap_runningActionsCount - 1;

if (window.obj614_onTap_runningActionsCount < 0) {
	window.obj614_onTap_runningActionsCount = 0;
} else if (window.obj614_onTap_runningActionsCount == 0) {
	obj614_onTap_actionGroup1();
}
}













































};
obj614_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj614_onTap_activeActionGroupIndex = -1;
		$("#obj614").trigger("obj614_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 614) {
				console.warn("de-queueing event obj614." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj614").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj614_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

















































































/*
 *
 *   obj1310: Event Touch Down
 *
 */

$("#obj1310").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1310_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1310_onTap is still running");
	return;
}
var obj1310_onTap_runningActionsCount = 0;
var obj1310_onTap_loopCount = 0;
obj1310_onTap_actionGroup0();
});


















/*
 *
 *   obj605: Event Touch Down
 *
 */

$("#obj605").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj605_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj605_onTap is still running");
	return;
}
var obj605_onTap_runningActionsCount = 0;
var obj605_onTap_loopCount = 0;
obj605_onTap_actionGroup0();
});





































/*
 *
 *   obj623: Event Touch Down
 *
 */

$("#obj623").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj623_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj623_onTap is still running");
	return;
}
var obj623_onTap_runningActionsCount = 0;
var obj623_onTap_loopCount = 0;
obj623_onTap_actionGroup0();
});


















/*
 *
 *   obj617: Event Touch Down
 *
 */

$("#obj617").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj617_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj617_onTap is still running");
	return;
}
var obj617_onTap_runningActionsCount = 0;
var obj617_onTap_loopCount = 0;
obj617_onTap_actionGroup0();
});


















/*
 *
 *   obj614: Event Touch Down
 *
 */

$("#obj614").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj614_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj614_onTap is still running");
	return;
}
var obj614_onTap_runningActionsCount = 0;
var obj614_onTap_loopCount = 0;
obj614_onTap_actionGroup0();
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
	
$("#obj634").trigger('SCEventShow');
$("#obj639").trigger('SCEventShow');
$("#obj600").trigger('SCEventShow');
$("#obj1310").trigger('SCEventShow');
$("#obj605").trigger('SCEventShow');
$("#obj608").trigger('SCEventShow');
$("#obj617").trigger('SCEventShow');
$("#obj614").trigger('SCEventShow');
	

});