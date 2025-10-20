import React from 'react';
import { Student } from '@/types/student';
import { useCourseStore } from '@/stores/useCourseStore';
import { formatCurrency } from '@/shared/utils/currency';

type CoursesFormProps = {
  student?: Student;
};

export function CoursesForm({ student }: CoursesFormProps) {
  const { courses } = useCourseStore();
  const [selectedCourses, setSelectedCourses] = React.useState<string[]>(
    student?.courses.map(c => c.id) || []
  );

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-medium text-navy">Cursos</h2>

      <div className="space-y-4">
        {courses.map(course => {
          const isSelected = selectedCourses.includes(course.id);
          const studentCourse = student?.courses.find(c => c.id === course.id);

          return (
            <div key={course.id} className="flex items-start space-x-4 p-4 bg-light rounded-lg">
              <input
                type="checkbox"
                name="courses"
                value={course.id}
                checked={isSelected}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedCourses([...selectedCourses, course.id]);
                  } else {
                    setSelectedCourses(selectedCourses.filter(id => id !== course.id));
                  }
                }}
                className="mt-1 h-4 w-4 text-primary border-gray rounded focus:ring-primary"
              />
              
              <div className="flex-1">
                <div className="flex justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-navy">{course.name}</h3>
                    <p className="text-sm text-gray">{course.schedule}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-navy">
                      {formatCurrency(course.price)}
                    </p>
                  </div>
                </div>

                {isSelected && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-navy">
                      Descuento (%)
                    </label>
                    <input
                      type="number"
                      name={`discount-${course.id}`}
                      min="0"
                      max="100"
                      defaultValue={studentCourse?.discount || 0}
                      className="mt-1 block w-32 rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}