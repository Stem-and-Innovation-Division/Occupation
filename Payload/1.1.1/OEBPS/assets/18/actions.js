pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 1124;
pubcoder.page.title = pubcoder.page.title || "18";
pubcoder.page.number = pubcoder.page.number || 18;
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
var obj1144_onTap_activeActionGroupIndex = -1;
var obj1144_onTap_runningActionsCount = 0;
var obj1144_onTap_loopCount = 0;
var obj1328_onTap_activeActionGroupIndex = -1;
var obj1328_onTap_runningActionsCount = 0;
var obj1328_onTap_loopCount = 0;
var obj1133_onTap_activeActionGroupIndex = -1;
var obj1133_onTap_runningActionsCount = 0;
var obj1133_onTap_loopCount = 0;
var obj1155_onTap_activeActionGroupIndex = -1;
var obj1155_onTap_runningActionsCount = 0;
var obj1155_onTap_loopCount = 0;
var obj1139_onTap_activeActionGroupIndex = -1;
var obj1139_onTap_runningActionsCount = 0;
var obj1139_onTap_loopCount = 0;
var obj1149_onTap_activeActionGroupIndex = -1;
var obj1149_onTap_runningActionsCount = 0;
var obj1149_onTap_loopCount = 0;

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
		
obj1144_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1144_onTap_activeActionGroupIndex = -1;
		$("#obj1144").trigger("obj1144_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1144) {
				console.warn("de-queueing event obj1144." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1144").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1144_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1146();
function goToPage_1146() {
	window.obj1144_onTap_runningActionsCount = obj1144_onTap_runningActionsCount + 1;

	$("#anchor129")[0].click();
	window.obj1144_onTap_runningActionsCount = window.obj1144_onTap_runningActionsCount - 1;

if (window.obj1144_onTap_runningActionsCount < 0) {
	window.obj1144_onTap_runningActionsCount = 0;
} else if (window.obj1144_onTap_runningActionsCount == 0) {
	obj1144_onTap_actionGroup1();
}
}













































};
obj1144_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1144_onTap_activeActionGroupIndex = -1;
		$("#obj1144").trigger("obj1144_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1144) {
				console.warn("de-queueing event obj1144." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1144").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1144_onTap_activeActionGroupIndex = 1;
	














































};
obj1328_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1328_onTap_activeActionGroupIndex = -1;
		$("#obj1328").trigger("obj1328_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1328) {
				console.warn("de-queueing event obj1328." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1328").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1328_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1330();
function goToPage_1330() {
	window.obj1328_onTap_runningActionsCount = obj1328_onTap_runningActionsCount + 1;

	$("#anchor130")[0].click();
	window.obj1328_onTap_runningActionsCount = window.obj1328_onTap_runningActionsCount - 1;

if (window.obj1328_onTap_runningActionsCount < 0) {
	window.obj1328_onTap_runningActionsCount = 0;
} else if (window.obj1328_onTap_runningActionsCount == 0) {
	obj1328_onTap_actionGroup1();
}
}













































};
obj1328_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1328_onTap_activeActionGroupIndex = -1;
		$("#obj1328").trigger("obj1328_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1328) {
				console.warn("de-queueing event obj1328." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1328").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1328_onTap_activeActionGroupIndex = 1;
	














































};
obj1133_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1133_onTap_activeActionGroupIndex = -1;
		$("#obj1133").trigger("obj1133_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1133) {
				console.warn("de-queueing event obj1133." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1133").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1133_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1135();
function goToPage_1135() {
	window.obj1133_onTap_runningActionsCount = obj1133_onTap_runningActionsCount + 1;

	$("#anchor131")[0].click();
	window.obj1133_onTap_runningActionsCount = window.obj1133_onTap_runningActionsCount - 1;

if (window.obj1133_onTap_runningActionsCount < 0) {
	window.obj1133_onTap_runningActionsCount = 0;
} else if (window.obj1133_onTap_runningActionsCount == 0) {
	obj1133_onTap_actionGroup1();
}
}













































};
obj1133_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1133_onTap_activeActionGroupIndex = -1;
		$("#obj1133").trigger("obj1133_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1133) {
				console.warn("de-queueing event obj1133." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1133").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1133_onTap_activeActionGroupIndex = 1;
	














































};
obj1155_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1155_onTap_activeActionGroupIndex = -1;
		$("#obj1155").trigger("obj1155_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1155) {
				console.warn("de-queueing event obj1155." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1155").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1155_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1162 
hide_1158();
function hide_1158() {
	var selector = "#obj1162";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1155_onTap_runningActionsCount = obj1155_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1155_onTap_runningActionsCount = window.obj1155_onTap_runningActionsCount - 1;

if (window.obj1155_onTap_runningActionsCount < 0) {
	window.obj1155_onTap_runningActionsCount = 0;
} else if (window.obj1155_onTap_runningActionsCount == 0) {
	obj1155_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1158(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1155_onTap_runningActionsCount = window.obj1155_onTap_runningActionsCount - 1;

if (window.obj1155_onTap_runningActionsCount < 0) {
	window.obj1155_onTap_runningActionsCount = 0;
} else if (window.obj1155_onTap_runningActionsCount == 0) {
	obj1155_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj1155 
hide_1159();
function hide_1159() {
	var selector = "#obj1155";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1155_onTap_runningActionsCount = obj1155_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1155_onTap_runningActionsCount = window.obj1155_onTap_runningActionsCount - 1;

if (window.obj1155_onTap_runningActionsCount < 0) {
	window.obj1155_onTap_runningActionsCount = 0;
} else if (window.obj1155_onTap_runningActionsCount == 0) {
	obj1155_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1159(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1155_onTap_runningActionsCount = window.obj1155_onTap_runningActionsCount - 1;

if (window.obj1155_onTap_runningActionsCount < 0) {
	window.obj1155_onTap_runningActionsCount = 0;
} else if (window.obj1155_onTap_runningActionsCount == 0) {
	obj1155_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj1149
(function(){
	window.obj1155_onTap_runningActionsCount = obj1155_onTap_runningActionsCount + 1;


	var selector = "#obj1149";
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
					window.obj1155_onTap_runningActionsCount = window.obj1155_onTap_runningActionsCount - 1;

if (window.obj1155_onTap_runningActionsCount < 0) {
	window.obj1155_onTap_runningActionsCount = 0;
} else if (window.obj1155_onTap_runningActionsCount == 0) {
	obj1155_onTap_actionGroup1();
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
				window.obj1155_onTap_runningActionsCount = window.obj1155_onTap_runningActionsCount - 1;

if (window.obj1155_onTap_runningActionsCount < 0) {
	window.obj1155_onTap_runningActionsCount = 0;
} else if (window.obj1155_onTap_runningActionsCount == 0) {
	obj1155_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj1162 
stopMovie_1157();
function stopMovie_1157() {
	window.obj1155_onTap_runningActionsCount = obj1155_onTap_runningActionsCount + 1;

	var myVideo = $("#obj1162")[0];
	myVideo.pause();
	window.obj1155_onTap_runningActionsCount = window.obj1155_onTap_runningActionsCount - 1;

if (window.obj1155_onTap_runningActionsCount < 0) {
	window.obj1155_onTap_runningActionsCount = 0;
} else if (window.obj1155_onTap_runningActionsCount == 0) {
	obj1155_onTap_actionGroup1();
}
}




































};
obj1155_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1155_onTap_activeActionGroupIndex = -1;
		$("#obj1155").trigger("obj1155_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1155) {
				console.warn("de-queueing event obj1155." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1155").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1155_onTap_activeActionGroupIndex = 1;
	














































};
obj1139_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1139_onTap_activeActionGroupIndex = -1;
		$("#obj1139").trigger("obj1139_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1139) {
				console.warn("de-queueing event obj1139." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1139").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1139_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1141();
function goToPage_1141() {
	window.obj1139_onTap_runningActionsCount = obj1139_onTap_runningActionsCount + 1;

	$("#anchor132")[0].click();
	window.obj1139_onTap_runningActionsCount = window.obj1139_onTap_runningActionsCount - 1;

if (window.obj1139_onTap_runningActionsCount < 0) {
	window.obj1139_onTap_runningActionsCount = 0;
} else if (window.obj1139_onTap_runningActionsCount == 0) {
	obj1139_onTap_actionGroup1();
}
}













































};
obj1139_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1139_onTap_activeActionGroupIndex = -1;
		$("#obj1139").trigger("obj1139_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1139) {
				console.warn("de-queueing event obj1139." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1139").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1139_onTap_activeActionGroupIndex = 1;
	














































};
obj1149_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1149_onTap_activeActionGroupIndex = -1;
		$("#obj1149").trigger("obj1149_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1149) {
				console.warn("de-queueing event obj1149." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1149").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1149_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj1162
(function(){
	window.obj1149_onTap_runningActionsCount = obj1149_onTap_runningActionsCount + 1;


	var selector = "#obj1162";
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
					window.obj1149_onTap_runningActionsCount = window.obj1149_onTap_runningActionsCount - 1;

if (window.obj1149_onTap_runningActionsCount < 0) {
	window.obj1149_onTap_runningActionsCount = 0;
} else if (window.obj1149_onTap_runningActionsCount == 0) {
	obj1149_onTap_actionGroup1();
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
				window.obj1149_onTap_runningActionsCount = window.obj1149_onTap_runningActionsCount - 1;

if (window.obj1149_onTap_runningActionsCount < 0) {
	window.obj1149_onTap_runningActionsCount = 0;
} else if (window.obj1149_onTap_runningActionsCount == 0) {
	obj1149_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1149_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1149_onTap_activeActionGroupIndex = -1;
		$("#obj1149").trigger("obj1149_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1149) {
				console.warn("de-queueing event obj1149." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1149").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1149_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj1162 
playMovie_1152();
function playMovie_1152() {
	window.obj1149_onTap_runningActionsCount = obj1149_onTap_runningActionsCount + 1;

	var myVideo = $("#obj1162")[0];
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
		    window.obj1149_onTap_runningActionsCount = window.obj1149_onTap_runningActionsCount - 1;

if (window.obj1149_onTap_runningActionsCount < 0) {
	window.obj1149_onTap_runningActionsCount = 0;
} else if (window.obj1149_onTap_runningActionsCount == 0) {
	obj1149_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1149_onTap_runningActionsCount = window.obj1149_onTap_runningActionsCount - 1;

if (window.obj1149_onTap_runningActionsCount < 0) {
	window.obj1149_onTap_runningActionsCount = 0;
} else if (window.obj1149_onTap_runningActionsCount == 0) {
	obj1149_onTap_actionGroup2();
}
	}
}






































};
obj1149_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1149_onTap_activeActionGroupIndex = -1;
		$("#obj1149").trigger("obj1149_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1149) {
				console.warn("de-queueing event obj1149." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1149").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1149_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1149 
hide_1153();
function hide_1153() {
	var selector = "#obj1149";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1149_onTap_runningActionsCount = obj1149_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1149_onTap_runningActionsCount = window.obj1149_onTap_runningActionsCount - 1;

if (window.obj1149_onTap_runningActionsCount < 0) {
	window.obj1149_onTap_runningActionsCount = 0;
} else if (window.obj1149_onTap_runningActionsCount == 0) {
	obj1149_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1153(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1149_onTap_runningActionsCount = window.obj1149_onTap_runningActionsCount - 1;

if (window.obj1149_onTap_runningActionsCount < 0) {
	window.obj1149_onTap_runningActionsCount = 0;
} else if (window.obj1149_onTap_runningActionsCount == 0) {
	obj1149_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj1149_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1149_onTap_activeActionGroupIndex = -1;
		$("#obj1149").trigger("obj1149_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1149) {
				console.warn("de-queueing event obj1149." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1149").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1149_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj1155
(function(){
	window.obj1149_onTap_runningActionsCount = obj1149_onTap_runningActionsCount + 1;


	var selector = "#obj1155";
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
					window.obj1149_onTap_runningActionsCount = window.obj1149_onTap_runningActionsCount - 1;

if (window.obj1149_onTap_runningActionsCount < 0) {
	window.obj1149_onTap_runningActionsCount = 0;
} else if (window.obj1149_onTap_runningActionsCount == 0) {
	obj1149_onTap_actionGroup4();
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
				window.obj1149_onTap_runningActionsCount = window.obj1149_onTap_runningActionsCount - 1;

if (window.obj1149_onTap_runningActionsCount < 0) {
	window.obj1149_onTap_runningActionsCount = 0;
} else if (window.obj1149_onTap_runningActionsCount == 0) {
	obj1149_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1149_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1149_onTap_activeActionGroupIndex = -1;
		$("#obj1149").trigger("obj1149_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1149) {
				console.warn("de-queueing event obj1149." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1149").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1149_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

















































































/*
 *
 *   obj1144: Event Touch Down
 *
 */

$("#obj1144").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1144_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1144_onTap is still running");
	return;
}
var obj1144_onTap_runningActionsCount = 0;
var obj1144_onTap_loopCount = 0;
obj1144_onTap_actionGroup0();
});





































/*
 *
 *   obj1328: Event Touch Down
 *
 */

$("#obj1328").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1328_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1328_onTap is still running");
	return;
}
var obj1328_onTap_runningActionsCount = 0;
var obj1328_onTap_loopCount = 0;
obj1328_onTap_actionGroup0();
});


















/*
 *
 *   obj1133: Event Touch Down
 *
 */

$("#obj1133").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1133_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1133_onTap is still running");
	return;
}
var obj1133_onTap_runningActionsCount = 0;
var obj1133_onTap_loopCount = 0;
obj1133_onTap_actionGroup0();
});





































/*
 *
 *   obj1155: Event Touch Down
 *
 */

$("#obj1155").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1155_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1155_onTap is still running");
	return;
}
var obj1155_onTap_runningActionsCount = 0;
var obj1155_onTap_loopCount = 0;
obj1155_onTap_actionGroup0();
});


















/*
 *
 *   obj1139: Event Touch Down
 *
 */

$("#obj1139").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1139_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1139_onTap is still running");
	return;
}
var obj1139_onTap_runningActionsCount = 0;
var obj1139_onTap_loopCount = 0;
obj1139_onTap_actionGroup0();
});


















/*
 *
 *   obj1149: Event Touch Down
 *
 */

$("#obj1149").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1149_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1149_onTap is still running");
	return;
}
var obj1149_onTap_runningActionsCount = 0;
var obj1149_onTap_loopCount = 0;
obj1149_onTap_actionGroup0();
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
	
$("#obj1363").trigger('SCEventShow');
$("#obj1168").trigger('SCEventShow');
$("#obj1142").trigger('SCEventShow');
$("#obj1144").trigger('SCEventShow');
$("#obj1128").trigger('SCEventShow');
$("#obj1328").trigger('SCEventShow');
$("#obj1133").trigger('SCEventShow');
$("#obj1136").trigger('SCEventShow');
$("#obj1139").trigger('SCEventShow');
$("#obj1149").trigger('SCEventShow');
	

});