import { Injectable } from '@angular/core';
import { Actions, createEffect } from '@ngrx/effects';
import { filter, ignoreElements, tap } from 'rxjs/operators';
import { NotificationService } from './notification.service';

@Injectable()
export class ErrorEffects {
  entityTranslationMap: { [key: string]: string } = {
    Project: 'Projekt',
    SubProject: 'Unterprojekt',
    ProjectMember: 'Mitarbeiter',
    Customer: 'Kunde',
    TimeExpense: 'Zeitaufwand',
    Holiday: 'Urlaubsantrag',
  };

  entityTranslationMapDative: { [key: string]: string } = {
    ...this.entityTranslationMap,
    Customer: 'Kunden',
  };

  mapActionTypeToTranslation(actionType: string, entityGrammarDative: boolean) {
    const actionParts = actionType.split(' ');
    const actionKeyword = actionParts[1].toLowerCase();
    const actionResult = actionParts[3].toLowerCase();
    let actionTranslation = '?';
    let actionTranslation2 = '?';
    let entityTranslation = '?';
    let resultTranslation = '?';
    switch (actionKeyword) {
      case 'create':
        actionTranslation = 'Anlegen';
        actionTranslation2 = 'angelegt';
        break;
      case 'load':
        actionTranslation = 'Laden';
        actionTranslation2 = 'geladen';
        break;
      case 'update':
        actionTranslation = 'Speichern';
        actionTranslation2 = 'gespeichert';
        break;
      case 'delete':
        actionTranslation = 'Löschen';
        actionTranslation2 = 'gelöscht';
        break;
    }
    switch (actionResult) {
      case 'failure':
        resultTranslation = 'Fehler';
        break;
      case 'error':
        resultTranslation = 'Fehler';
        break;
      case 'success':
        resultTranslation = 'Erfolg';
        actionTranslation = actionTranslation2;
        break;
    }
    const entityMatch = actionType.match(/\[([^\]]+)\]/);
    if (entityMatch && entityMatch[1]) {
      const entityKey = entityMatch[1];
      entityTranslation =
        (entityGrammarDative
          ? this.entityTranslationMapDative
          : this.entityTranslationMap)[entityKey] ?? entityKey;
    }
    return {
      actionName: actionTranslation,
      entityName: entityTranslation,
      actionResult: resultTranslation,
    };
  }

  //Show any error
  showErrorMessageEffect$ = createEffect(
    () => {
      return this.actions$.pipe(
        filter(action => {
          return action.hasOwnProperty('error'); //&& action.type.includes('Failure')
        }),
        tap((action: any) => {
          //Store error messages properties: action?.error?.message, action?.type
          const { actionName, entityName, actionResult } =
            this.mapActionTypeToTranslation(action?.type, true);
          const title =
            actionResult +
            (actionName ? ` beim ${actionName}` : '') +
            (entityName ? ` vom ${entityName}` : '');
          this.notificationService.error(action?.error?.error?.message, title);
          console.log(`Error: ${action?.type} ${action?.error?.message}`);
        }),
        ignoreElements()
      );
    },
    { dispatch: false }
  );
  //Show user action success
  showSuccessMessageEffect$ = createEffect(
    () => {
      return this.actions$.pipe(
        filter(action => {
          return (
            action.type.includes('Success') && !action.type.includes('Load')
          );
        }),
        tap(action => {
          //Store success messages properties: action?.type
          const { actionName, entityName, actionResult } =
            this.mapActionTypeToTranslation(action?.type, false);
          const translation =
            (actionName ? `${entityName}` : '') +
            (entityName ? ` ${actionName}` : '');
          this.notificationService.success(translation, '');
        }),
        ignoreElements()
      );
    },
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private notificationService: NotificationService
  ) {}
}
