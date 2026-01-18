public with sharing class AccountListViewController {
    @AuraEnabled(cacheable=true)
    public static List<ListView> getAccountListViews() {
        return [
            SELECT Id, Name, DeveloperName 
            FROM ListView 
            WHERE SObjectType = 'Account' 
            ORDER BY Name
        ];
    }
}