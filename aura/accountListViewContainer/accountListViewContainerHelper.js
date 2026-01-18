({
    getAccountListViews : function(component) {
        let action = component.get("c.getAccountListViews");
        action.setCallback(this, function(response) {
            if (response.getState() === "SUCCESS") {
                let listViews = response.getReturnValue();
                component.set("v.listViews", listViews);

                if (listViews && listViews.length > 0) {
                    // Automatically select first list view as default
                    let defaultView = listViews[0].DeveloperName;
                    component.set("v.selectedListView", defaultView);
                    component.set("v.showListView", true);
                }
            } else {
                console.error("Error fetching list views:", response.getError());
            }
        });
        $A.enqueueAction(action);
    }
})