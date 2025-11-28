function(instance, properties, context) {

  	// REMOVE OLD LISTENER ONLY IF ALREADY HAD A LISTENER
    if(instance.data.element_id && instance.data.event){
    	instance.data.removeListener()
    }

}