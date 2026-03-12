interface UserInput {
    username: string;
    password: string;
    dob: Date;
    addresses: UserAddress[];
}

interface UserAddress {
    house: string;
    city: string;
    zip: string;
    street: string;
}

export type LoginInput = Pick<UserInput, 'username' | 'password'>;

export type CreateUser = Omit<UserInput, 'user_id' | 'created_at' | 'modified_at' | 'status'>;
