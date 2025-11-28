function(instance, properties, context) {
    
    // ERRORS
    if(!properties.element_id || !properties.event){
    	instance.data.reportError('You must provide a valid DOM event and element id.')
    }
    
    // REMOVE OLD LISTENER
    if(instance.data.element_id && instance.data.event){ 
    	instance.data.removeListener()
    }
    
    // ADD LISTENER
    if(properties.enabled){
    	instance.data.addListener(properties.element_id, properties.event)
    }
    
}