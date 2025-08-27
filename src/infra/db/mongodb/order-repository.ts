import { Order } from '../../../domain/entities/order';
import { OrderModel } from './models/order-model';

export class OrderMongoRepository {
    async store(order: Order): Promise<boolean> {
        try {
            await OrderModel.create(order);
            return true;
        } catch (error) {
            console.log(error);
            return false;
        }
    }
} 
