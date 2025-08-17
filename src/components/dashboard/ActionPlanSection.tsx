import React, { useState, useEffect } from 'react';
import { Plus, Search, Calendar, User, AlertCircle } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Task } from '../../types/dashboard';
import { apiService } from '../../services/api';

export const ActionPlanSection: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      try {
        const response = await apiService.getTasks();
        if (response.success && response.data) {
          setTasks(response.data);
        }
      } catch (error) {
        console.error('Error fetching tasks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Дууссан';
      case 'in_progress':
        return 'Хийгдэж байна';
      case 'pending':
        return 'Хүлээгдэж байна';
      default:
        return status;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4"></div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-gray-100 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Action Plan</h2>
          <p className="text-gray-600">Байгууллагын үйл ажиллагааны төлөвлөгөө болон даалгавруудыг удирдна уу</p>
        </div>
        <Button variant="primary">
          <Plus className="w-4 h-4 mr-2" />
          Шинэ даалгавар
        </Button>
      </div>

      {/* Search and filters */}
      <div className="mb-6">
        <Input
          type="text"
          placeholder="Даалгавар хайх..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          icon={<Search className="w-4 h-4" />}
          className="max-w-md"
        />
      </div>

      {/* Tasks list */}
      <div className="space-y-4">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                    {getStatusText(task.status)}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">{task.description}</p>
                
                <div className="flex items-center space-x-6 text-sm text-gray-500">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    {task.assignee}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(task.dueDate).toLocaleDateString('mn-MN')}
                  </div>
                  <div className="flex items-center">
                    <AlertCircle className={`w-4 h-4 mr-1 ${getPriorityColor(task.priority)}`} />
                    <span className={getPriorityColor(task.priority)}>
                      {task.priority === 'high' ? 'Яаралтай' : task.priority === 'medium' ? 'Дунд' : 'Бага'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="text-xs text-gray-500">
                Категори: {task.category}
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  Засах
                </Button>
                <Button variant="ghost" size="sm">
                  Дэлгэрэнгүй
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTasks.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <AlertCircle className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            {searchQuery ? 'Хайлтын үр дүн олдсонгүй' : 'Даалгавар байхгүй'}
          </h3>
          <p className="text-gray-500 mb-6">
            {searchQuery
              ? 'Таны хайлтанд тохирох даалгавар олдсонгүй.'
              : 'Одоохондоо ямар ч даалгавар байхгүй байна. Эхний даалгавараа үүсгэж эхлээрэй.'}
          </p>
          {!searchQuery && (
            <Button variant="primary">
              <Plus className="w-4 h-4 mr-2" />
              Эхний даалгавар үүсгэх
            </Button>
          )}
        </div>
      )}
    </div>
  );
};