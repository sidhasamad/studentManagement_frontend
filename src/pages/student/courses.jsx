import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { fetchCourses } from '../../component/redux/admin/courseSlice';

const Courses = () => {
  const dispatch = useDispatch();
  const courses = useSelector(state => state.course.list);
  const user = useSelector(state => state.auth.user);
  const loading = useSelector(state => state.course.loading);

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  const handleJoin = async (courseId) => {
    if (!user) {
      alert('Please login to join courses');
      return;
    }
    try {
      await axios.post(`/api/students/${user._id}/join`, { course: courseId });
      alert('Successfully joined course!');
      dispatch(fetchCourses());
    } catch (err) {
      alert('Failed to join: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleLeave = async (courseId) => {
    if (!user) return;
    try {
      await axios.post(`/api/students/${user._id}/leave`, { course: courseId });
      alert('Successfully left course');
      dispatch(fetchCourses());
    } catch (err) {
      alert('Failed to leave: ' + (err.response?.data?.error || err.message));
    }
  };

  if (!courses) return <p>No courses available</p>;
  if (!user) return <p>Please login to view courses</p>;

  return (
    <div className="course-page">
      <h2>Available Courses</h2>
      
      {loading ? (
        <p>Loading courses...</p>
      ) : (
        <div className="course-list">
          {courses.map(course => (
            <div key={course._id} className="course-card">
              <h3>{course.name}</h3>
              <p>{course.description}</p>
              <p>Program: {course.program}</p>
              
              {user?.courses?.includes(course._id) ? (
                <button 
                  onClick={() => handleLeave(course._id)}
                  className="leave-btn"
                >
                  Leave Course
                </button>
              ) : (
                <button 
                  onClick={() => handleJoin(course._id)}
                  className="join-btn"
                >
                  Join Course
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Courses;