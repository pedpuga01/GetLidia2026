// Análisis de ventas y matrículas 2024-2025
export const salesData = {
  // 2024
  '2024': [
    { month: 'Enero', courses: 3, students: 15, revenue: 1125000 },    // Baja por vacaciones
    { month: 'Febrero', courses: 4, students: 25, revenue: 1875000 },  // Inicio año académico
    { month: 'Marzo', courses: 8, students: 55, revenue: 4125000 },    // Peak matriculas
    { month: 'Abril', courses: 7, students: 52, revenue: 3900000 },    // Estabilización
    { month: 'Mayo', courses: 7, students: 50, revenue: 3750000 },     // Estable
    { month: 'Junio', courses: 6, students: 48, revenue: 3600000 },    // Leve baja
    { month: 'Julio', courses: 5, students: 45, revenue: 3375000 },    // Vacaciones invierno
    { month: 'Agosto', courses: 6, students: 47, revenue: 3525000 },   // Repunte
    { month: 'Septiembre', courses: 6, students: 46, revenue: 3450000 },// Estable
    { month: 'Octubre', courses: 5, students: 44, revenue: 3300000 },  // Leve baja
    { month: 'Noviembre', courses: 5, students: 42, revenue: 3150000 }, // Preparación cierre
    { month: 'Diciembre', courses: 4, students: 35, revenue: 2625000 }, // Cierre año
  ],
  // 2025 (Proyección con crecimiento del 15%)
  '2025': [
    { month: 'Enero', courses: 4, students: 18, revenue: 1350000 },
    { month: 'Febrero', courses: 5, students: 29, revenue: 2175000 },
    { month: 'Marzo', courses: 9, students: 63, revenue: 4725000 },
    { month: 'Abril', courses: 8, students: 60, revenue: 4500000 },
    { month: 'Mayo', courses: 8, students: 58, revenue: 4350000 },
    { month: 'Junio', courses: 7, students: 55, revenue: 4125000 },
    { month: 'Julio', courses: 6, students: 52, revenue: 3900000 },
    { month: 'Agosto', courses: 7, students: 54, revenue: 4050000 },
    { month: 'Septiembre', courses: 7, students: 53, revenue: 3975000 },
    { month: 'Octubre', courses: 6, students: 51, revenue: 3825000 },
    { month: 'Noviembre', courses: 6, students: 48, revenue: 3600000 },
    { month: 'Diciembre', courses: 5, students: 40, revenue: 3000000 },
  ]
};

// Análisis de tendencias
export const trends = {
  seasonality: {
    highSeason: ['Febrero', 'Marzo', 'Abril'], // Inicio año académico
    mediumSeason: ['Mayo', 'Junio', 'Agosto', 'Septiembre'], // Meses regulares
    lowSeason: ['Enero', 'Julio', 'Diciembre'] // Vacaciones
  },
  averageGrowth: {
    courses: 15, // % crecimiento anual en cursos
    students: 15, // % crecimiento anual en alumnos
    revenue: 15  // % crecimiento anual en ingresos
  },
  keyMetrics: {
    averageStudentsPerCourse: 8, // Promedio de alumnos por curso
    averageRevenuePerStudent: 75000, // Ingreso promedio por alumno
    retentionRate: 85 // % de retención de alumnos
  }
};