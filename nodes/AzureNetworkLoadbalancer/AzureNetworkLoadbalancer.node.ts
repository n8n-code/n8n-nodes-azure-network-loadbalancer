import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureNetworkLoadbalancer implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Network Loadbalancer',
                name: 'N8nDevAzureNetworkLoadbalancer',
                icon: { light: 'file:./azure-network-loadbalancer.png', dark: 'file:./azure-network-loadbalancer.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Network Management API manages network resources via RESTful web services.',
                defaults: { name: 'Azure Network Loadbalancer' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureNetworkLoadbalancerApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
