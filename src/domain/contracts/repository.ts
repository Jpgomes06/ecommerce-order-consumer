import { Order } from '../entities/order';

export interface StoreOrderRepository {
    store(order: Order): Promise<boolean>;
}
