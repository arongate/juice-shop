/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import {
  Model,
  type InferAttributes,
  type InferCreationAttributes,
  DataTypes,
  type CreationOptional,
  type Sequelize
} from 'sequelize'

class ProductCategory extends Model<
InferAttributes<ProductCategory>,
InferCreationAttributes<ProductCategory>
> {
  declare id: CreationOptional<number>
  declare ProductId: number
  declare CategoryId: number
}

const ProductCategoryModelInit = (sequelize: Sequelize) => {
  ProductCategory.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      ProductId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
      },
      CategoryId: {
        type: DataTypes.INTEGER,
        allowNull: false
      }
    },
    {
      tableName: 'ProductCategories',
      sequelize
    }
  )
}

export { ProductCategory as ProductCategoryModel, ProductCategoryModelInit }
