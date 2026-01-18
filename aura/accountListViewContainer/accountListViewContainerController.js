({
    doInit : function(component, event, helper) {
        helper.getAccountListViews(component);
    },

    handleListViewChange : function(component, event, helper) {
        // Hide list view to trigger full re-render
        component.set("v.showListView", false);

        window.setTimeout($A.getCallback(function() {
            let selected = event.getSource().get("v.value");
            component.set("v.selectedListView", selected);
            component.set("v.showListView", true);
        }), 100);
    }
})