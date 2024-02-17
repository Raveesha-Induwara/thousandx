var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, NotFoundException } from '@nestjs/common';
let UsersService = class UsersService {
    constructor() {
        this.users = [
            {
                "id": 1,
                "name": "Raveesha",
                "email": "rinduwara@gmail.com",
            },
            {
                "id": 2,
                "name": "Avishka",
                "email": "rinduwara@gmail.com",
            },
            {
                "id": 3,
                "name": "Jiyath",
                "email": "rinduwara@gmail.com",
            },
        ];
    }
    findOne(id) {
        const user = this.users.filter(user => user.id === id);
        if (user.length === 0)
            throw new NotFoundException('User Not Found');
        return user;
    }
    create(email, name) {
        const usersByHighestID = [...this.users].sort((a, b) => b.id - a.id);
        const newUser = {
            id: usersByHighestID[0].id + 1,
            name: name,
            email: email,
        };
        this.users.push(newUser);
        return newUser;
    }
    update(id, name, email) {
        this.users = this.users.map(user => {
            if (user.id === id) {
                return { ...user, id, name, email };
            }
            return user;
        });
        return this.findOne(id);
    }
    delete(id) {
        const removedUser = this.findOne(id);
        this.users = this.users.filter(user => user.id !== id);
        return removedUser;
    }
};
UsersService = __decorate([
    Injectable()
], UsersService);
export { UsersService };
//# sourceMappingURL=users.service.js.map