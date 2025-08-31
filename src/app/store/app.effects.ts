import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { map, mergeMap, catchError, switchMap, tap } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import * as AppActions from './app.actions';
import { AppState } from './app.reducers';

@Injectable()
export class AppEffects {
  constructor(
    private actions$: Actions,
    private store: Store<AppState>,
    private http: HttpClient,
    private router: Router
  ) {}

  // Effect pour charger les produits
  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.loadProducts),
      mergeMap(() =>
        this.http.get<any[]>('/api/products').pipe(
          map(products => AppActions.loadProductsSuccess({ products })),
          catchError(error => of(AppActions.loadProductsFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour créer un produit
  createProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.createProduct),
      mergeMap(({ product }) =>
        this.http.post<any>('/api/products', product).pipe(
          map(newProduct => AppActions.createProductSuccess({ product: newProduct })),
          catchError(error => of(AppActions.createProductFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour mettre à jour un produit
  updateProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.updateProduct),
      mergeMap(({ id, product }) =>
        this.http.put<any>(`/api/products/${id}`, product).pipe(
          map(updatedProduct => AppActions.updateProductSuccess({ product: updatedProduct })),
          catchError(error => of(AppActions.updateProductFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour supprimer un produit
  deleteProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.deleteProduct),
      mergeMap(({ id }) =>
        this.http.delete(`/api/products/${id}`).pipe(
          map(() => AppActions.deleteProductSuccess({ id })),
          catchError(error => of(AppActions.deleteProductFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour charger l'inventaire
  loadInventory$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.loadInventory),
      mergeMap(() =>
        this.http.get<any[]>('/api/inventory').pipe(
          map(inventory => AppActions.loadInventorySuccess({ inventory })),
          catchError(error => of(AppActions.loadInventoryFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour mettre à jour un article d'inventaire
  updateInventoryItem$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.updateInventoryItem),
      mergeMap(({ id, quantity }) =>
        this.http.patch<any>(`/api/inventory/${id}`, { quantity }).pipe(
          map(item => AppActions.updateInventoryItemSuccess({ item })),
          catchError(error => of(AppActions.updateInventoryItemFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour charger les ventes
  loadSales$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.loadSales),
      mergeMap(() =>
        this.http.get<any[]>('/api/sales').pipe(
          map(sales => AppActions.loadSalesSuccess({ sales })),
          catchError(error => of(AppActions.loadSalesFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour créer une vente
  createSale$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.createSale),
      mergeMap(({ sale }) =>
        this.http.post<any>('/api/sales', sale).pipe(
          map(newSale => AppActions.createSaleSuccess({ sale: newSale })),
          catchError(error => of(AppActions.createSaleFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour charger les commandes
  loadOrders$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.loadOrders),
      mergeMap(() =>
        this.http.get<any[]>('/api/orders').pipe(
          map(orders => AppActions.loadOrdersSuccess({ orders })),
          catchError(error => of(AppActions.loadOrdersFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour mettre à jour le statut d'une commande
  updateOrderStatus$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.updateOrderStatus),
      mergeMap(({ id, status }) =>
        this.http.patch<any>(`/api/orders/${id}`, { status }).pipe(
          map(order => AppActions.updateOrderStatusSuccess({ order })),
          catchError(error => of(AppActions.updateOrderStatusFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour charger les analytics
  loadAnalytics$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.loadAnalytics),
      mergeMap(() =>
        this.http.get<any>('/api/analytics').pipe(
          map(analytics => AppActions.loadAnalyticsSuccess({ analytics })),
          catchError(error => of(AppActions.loadAnalyticsFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour générer un rapport
  generateReport$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.generateReport),
      mergeMap(({ reportType, dateRange }) =>
        this.http.post<any>('/api/analytics/reports', { reportType, dateRange }).pipe(
          map(report => AppActions.generateReportSuccess({ report })),
          catchError(error => of(AppActions.generateReportFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour charger le statut de l'IA
  loadAIStatus$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.loadAIStatus),
      mergeMap(() =>
        this.http.get<any>('/api/ai/status').pipe(
          map(aiStatus => AppActions.loadAIStatusSuccess({ aiStatus })),
          catchError(error => of(AppActions.loadAIStatusFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour charger les prédictions
  loadPredictions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.loadPredictions),
      mergeMap(() =>
        this.http.get<any[]>('/api/ai/predictions').pipe(
          map(predictions => AppActions.loadPredictionsSuccess({ predictions })),
          catchError(error => of(AppActions.loadPredictionsFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour générer une prédiction
  generatePrediction$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.generatePrediction),
      mergeMap(({ predictionType, parameters }) =>
        this.http.post<any>('/api/ai/predictions', { type: predictionType, parameters }).pipe(
          map(prediction => AppActions.generatePredictionSuccess({ prediction })),
          catchError(error => of(AppActions.generatePredictionFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour entraîner un modèle IA
  trainAIModel$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.trainAIModel),
      mergeMap(({ modelType, data }) =>
        this.http.post<any>('/api/ai/models/train', { modelType, data }).pipe(
          map(model => AppActions.trainAIModelSuccess({ model })),
          catchError(error => of(AppActions.trainAIModelFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour charger les notifications
  loadNotifications$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.loadNotifications),
      mergeMap(() =>
        this.http.get<any[]>('/api/notifications').pipe(
          map(notifications => AppActions.loadNotificationsSuccess({ notifications })),
          catchError(error => of(AppActions.loadNotificationsFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour marquer une notification comme lue
  markNotificationAsRead$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.markNotificationAsRead),
      mergeMap(({ notificationId }) =>
        this.http.patch<any>(`/api/notifications/${notificationId}/read`, {}).pipe(
          map(() => AppActions.markNotificationAsRead({ notificationId })),
          catchError(error => of(AppActions.loadNotificationsFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour marquer toutes les notifications comme lues
  markAllNotificationsAsRead$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.markAllNotificationsAsRead),
      mergeMap(() =>
        this.http.patch<any>('/api/notifications/read-all', {}).pipe(
          map(() => AppActions.markAllNotificationsAsRead()),
          catchError(error => of(AppActions.loadNotificationsFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour créer une notification
  createNotification$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.createNotification),
      mergeMap(({ notification }) =>
        this.http.post<any>('/api/notifications', notification).pipe(
          map(newNotification => AppActions.createNotificationSuccess({ notification: newNotification })),
          catchError(error => of(AppActions.createNotificationFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour charger les paramètres
  loadSettings$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.loadSettings),
      mergeMap(() =>
        this.http.get<any>('/api/settings').pipe(
          map(settings => AppActions.loadSettingsSuccess({ settings })),
          catchError(error => of(AppActions.loadSettingsFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour sauvegarder les paramètres
  saveSettings$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.saveSettings),
      mergeMap(({ settings }) =>
        this.http.put<any>('/api/settings', settings).pipe(
          map(() => AppActions.saveSettingsSuccess()),
          catchError(error => of(AppActions.saveSettingsFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour la navigation
  navigateTo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.navigateTo),
      tap(({ route }) => this.router.navigate([route]))
    ),
    { dispatch: false }
  );

  // Effect pour afficher un snackbar
  showSnackbar$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.showSnackbar),
      tap(({ message, action, duration }) => {
        // TODO: Implémenter l'affichage du snackbar
        console.log('Snackbar:', message, action, duration);
      })
    ),
    { dispatch: false }
  );

  // Effect pour la synchronisation des données
  syncData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.syncData),
      mergeMap(() =>
        this.http.post<any>('/api/sync', {}).pipe(
          map(() => AppActions.syncDataSuccess()),
          catchError(error => of(AppActions.syncDataFailure({ error: error.message })))
        )
      )
    )
  );

  // Effect pour gérer les erreurs
  handleError$ = createEffect(() =>
    this.actions$.pipe(
      ofType(
        AppActions.loadProductsFailure,
        AppActions.loadInventoryFailure,
        AppActions.loadSalesFailure,
        AppActions.loadOrdersFailure,
        AppActions.loadAnalyticsFailure,
        AppActions.loadAIStatusFailure,
        AppActions.loadPredictionsFailure,
        AppActions.loadNotificationsFailure,
        AppActions.loadSettingsFailure
      ),
      map(({ error }) => AppActions.setError({ error }))
    )
  );

  // Effect pour nettoyer les erreurs lors du succès
  clearErrorOnSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(
        AppActions.loadProductsSuccess,
        AppActions.loadInventorySuccess,
        AppActions.loadSalesSuccess,
        AppActions.loadOrdersSuccess,
        AppActions.loadAnalyticsSuccess,
        AppActions.loadAIStatusSuccess,
        AppActions.loadPredictionsSuccess,
        AppActions.loadNotificationsSuccess,
        AppActions.loadSettingsSuccess
      ),
      map(() => AppActions.clearError())
    )
  );
}







