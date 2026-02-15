import { ICustomerRepository } from '../../../domain/repositories/ICustomerRepository';
import { IOrderRepository } from '../../../domain/repositories/IOrderRepository';
import { Customer } from '../../../domain/entities/Customer';
import { Order } from '../../../domain/entities/Order';

export interface CustomerDetailResponse {
    customer: Customer;
    orders: Order[];
}

export class GetCustomerDetailUseCase {
    constructor(
        private customerRepository: ICustomerRepository,
        private orderRepository: IOrderRepository
    ) { }

    async execute(customerId: string): Promise<CustomerDetailResponse> {
        const customer = await this.customerRepository.findById(customerId);

        if (!customer) {
            throw new Error('고객을 찾을 수 없습니다.');
        }

        const orders = await this.orderRepository.getOrdersByCustomerId(customerId);

        return {
            customer,
            orders
        };
    }
}
