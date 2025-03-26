const { Model, DataTypes } = require('sequelize');

class Marca extends Model {
    static initialize(sequelize) {
        this.init(
            {
                id_marca: {
                    type: DataTypes.INTEGER,
                    primaryKey: true,
                    autoIncrement: true
                },
                detalle: {
                    type: DataTypes.STRING(50),
                    allowNull: false,
                    unique: true
                },
                img: {
                    type: DataTypes.STRING(200),
                    allowNull: false,
                    unique: true
                }
            },
            {
                sequelize,
                modelName: 'Marca',
                tableName: 'marcas',
                timestamps: false
            }
        );
    }
    static associate(models) {
        this.hasMany(models.Carro, { foreignKey: 'id_marca', as: 'carros' });
    }
}

module.exports = Marca;
