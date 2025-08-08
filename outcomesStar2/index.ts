import { IInputs, IOutputs } from "./generated/ManifestTypes";
import {  StarDiagram } from "./Components";
import * as React from "react";
import * as d3 from "d3";
import DataSetInterfaces = ComponentFramework.PropertyHelper.DataSetApi;
type DataSet = ComponentFramework.PropertyTypes.DataSet;

let [firstScores, latestScores] = Array();

export class outcomesStar2 implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;

    /**
     * Empty constructor.
     */
    constructor() {
        // Empty
    }

    /**
     * Used to initialize the control instance. Controls can kick off remote server calls and other initialization actions here.
     * Data-set values are not initialized here, use updateView.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to property names defined in the manifest, as well as utility functions.
     * @param notifyOutputChanged A callback method to alert the framework that the control has new outputs ready to be retrieved asynchronously.
     * @param state A piece of data that persists in one session for a single user. Can be set at any point in a controls life cycle by calling 'setControlState' in the Mode interface.
     */
    public init(
        context: ComponentFramework.Context<IInputs>,
        
        
        

        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary
    ): void {
        
        this.notifyOutputChanged = notifyOutputChanged;
    }

    /**
     * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
     * @returns ReactElement root react element for the control
     */
    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        const firstScoresFormatted = context.parameters.firstScores.sortedRecordIds.map((id: string) => {
            const record = context.parameters.firstScores.records[id];
            return {
                category: record.getValue("category") as string,
                score: record.getValue("score") as number
            };
        });
        const latestScoresFormatted = context.parameters.latestScores.sortedRecordIds.map((id: string) => {
            const record = context.parameters.latestScores.records[id];
            return {
                category: record.getValue("category") as string,
                score: record.getValue("score") as number
            };
        });

        return React.createElement(
            StarDiagram,
            {
                firstScores: firstScoresFormatted,
                latestScores: latestScoresFormatted,
                width: 500,
                height: 500,
                colors: {
                    first: "#f97316",
                    latest: "#22c55e",
                    star: "#b8e6b8",
                    rings: "#d1d5db"
                },
                labels: {
                    first: "First Dataset",
                    latest: "Latest Dataset"
                },
                maxScore: 10
            }
        );
    }

    /**
     * It is called by the framework prior to a control receiving new data.
     * @returns an object based on nomenclature defined in manifest, expecting object[s] for property marked as "bound" or "output"
     */
    public getOutputs(): IOutputs {
        return {};
    }

    /**
     * Called when the control is to be removed from the DOM tree. Controls should use this call for cleanup.
     * i.e. cancelling any pending remote calls, removing listeners, etc.
     */
    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
