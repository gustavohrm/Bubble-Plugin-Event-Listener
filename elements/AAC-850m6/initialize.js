function(instance, context) {
    
    // REMOVE CANVAS
    instance.canvas.remove()
    
    // HANDLER
    const handler = (e) => {
        e.preventDefault()
        instance.triggerEvent('triggered')
        return;
    }
    
    // REPORT ERROR
    instance.data.reportError = (msg) => {
    	context.reportDebugger(msg)
        instance.publishState('error', msg)
        instance.triggerEvent('error')
    }
    
    // REMOVE LISTENER
    instance.data.removeListener = () => {
        // GET ELEMENT
    	const el = document.getElementById(instance.data.element_id)
        
        if(el){
        	el.removeEventListener(instance.data.event, handler)	   
        }
        
        // EXPOSE ENABLE STATE
        instance.publishState('enabled', false)
    }
    
    // ADD LISTENER
    instance.data.addListener = (element_id, event) => {
        // GET ELEMENT
        const el = document.getElementById(element_id)
        
        if(!el){
            return instance.data.reportError('Could not find an element with the provided id.')
        }
        
    	el.addEventListener(event, handler)
        
        // EXPOSE ENABLE STATE
        instance.publishState('enabled', true)
        
        // UPDATE SETTINGS
    	instance.data.element_id = element_id || undefined
        instance.data.event = event || undefined
    }

}