import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import UserCard from "../components/users/UserCard";
import UserForm from "../components/users/UserForm";
import { useAuth } from "../hooks/useAuth";
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from "../api/users";

export default function AdminUsers() {
  const { user: currentUser, updateUser: updateAuthUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    getUsers()
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function openForm(target = {}) {
    setNotice("");
    setError("");
    setEditing(target);
  }

  async function handleCreate(formData) {
    const data = await createUser(formData);
    setUsers([...users, data.user]);
    setEditing(null);
    setNotice("User created");
  }

  async function handleUpdate(formData) {
    const data = await updateUser(editing.id, formData);
    setUsers(users.map((u) => (u.id === data.user.id ? data.user : u)));
    if (data.user.id === currentUser.id) {
      updateAuthUser(data.user);
    }
    setEditing(null);
    setNotice("User updated");
  }

  async function handleDelete(target) {
    setNotice("");
    setError("");
    try {
      await deleteUser(target.id);
      setUsers(users.filter((u) => u.id !== target.id));
      setNotice(`${target.name} deleted`);
    } catch (err) {
      setError(err.message);
    }
  }

  const visible = users.filter((u) => {
    const text = `${u.name} ${u.email}`.toLowerCase();
    const matchesSearch = text.includes(search.trim().toLowerCase());
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const isEditingExisting = editing && editing.id;

  return (
    <Container className="py-8 sm:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            User Management
          </h1>
          <p className="mt-1 text-slate-600">{visible.length} shown</p>
        </div>
        <Button className="w-full sm:w-auto" onClick={() => openForm()}>
          Add user
        </Button>
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <Alert type="success">{notice}</Alert>
        <Alert>{error}</Alert>

        {editing && (
          <UserForm
            key={editing.id ?? "new"}
            initial={isEditingExisting ? editing : null}
            title={isEditingExisting ? "Edit user" : "Create a user"}
            submitLabel={isEditingExisting ? "Save changes" : "Create user"}
            onSubmit={isEditingExisting ? handleUpdate : handleCreate}
            onCancel={() => setEditing(null)}
          />
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:max-w-xs">
            <Input
              id="user-search"
              type="search"
              label="Search users"
              placeholder="Name or email"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {["all", "user", "admin"].map((role) => (
              <Button
                key={role}
                variant={roleFilter === role ? "primary" : "outline"}
                onClick={() => setRoleFilter(role)}
              >
                {role === "all"
                  ? "All roles"
                  : role === "user"
                    ? "Users"
                    : "Admins"}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6">
        {loading && <p className="text-slate-600">Loading users...</p>}
        {!loading && visible.length === 0 && (
          <p className="text-slate-600">No users found.</p>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((u) => (
            <UserCard
              key={u.id}
              userItem={u}
              isSelf={u.id === currentUser.id}
              onEdit={openForm}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}
