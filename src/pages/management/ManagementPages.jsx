
import ResourcePage from "../../components/ResourcePage";

// Import your Laravel API services
import {
    getBooks, createBook, updateBook, deleteBook
} from "../../services/bookService";

import {
    getCategories, createCategory, updateCategory, deleteCategory
} from "../../services/categoryService";

import {
    getAuthors, createAuthor, updateAuthor, deleteAuthor
} from "../../services/authorService";

import {
    getPublishers, createPublisher, updatePublisher, deletePublisher
} from "../../services/publisherService";

import {
    getLocations, createLocation, updateLocation, deleteLocation
} from "../../services/locationService";

import {
    getMembers, createMember, updateMember, deleteMember
} from "../../services/memberService";

import {
    getMemberStatuses, createMemberStatus,
    updateMemberStatus, deleteMemberStatus
} from "../../services/memberStatusService";

import {
    getLibraryStaff, createLibraryStaff,
    updateLibraryStaff, deleteLibraryStaff
} from "../../services/libraryStaffService";

import {
    getBookIssues, createBookIssue, updateBookIssue, deleteBookIssue
} from "../../services/bookIssueService";

import {
    getBookRequests, createBookRequest,
    updateBookRequest, deleteBookRequest
} from "../../services/bookRequestService";

import {
    getBookRequestStatuses, createBookRequestStatus,
    updateBookRequestStatus, deleteBookRequestStatus
} from "../../services/bookRequestStatusService";

import {
    getFineDues, createFineDue, updateFineDue, deleteFineDue
} from "../../services/fineDueService";

import {
    getFinePayments, createFinePayment,
    updateFinePayment, deleteFinePayment
} from "../../services/finePaymentService";

// Shared component for all resources
function Page({
    title, fetchItems, createItem, updateItem, deleteItem,
    canManage = false
}) {
    return (
        <ResourcePage
            title={title}
            fetchItems={fetchItems}
            createItem={createItem}
            updateItem={updateItem}
            deleteItem={deleteItem}
            canManage={canManage}
        />
    );
}

// Books: everyone can view; admin and librarian can manage
export function BooksPage({ role }) {
    return <Page title="Books" fetchItems={getBooks}
        createItem={createBook} updateItem={updateBook}
        deleteItem={deleteBook} canManage={["admin", "librarian"].includes(role)} />;
}

export function CategoriesPage() {
    return <Page title="Categories" fetchItems={getCategories}
        createItem={createCategory} updateItem={updateCategory}
        deleteItem={deleteCategory} canManage />;
}

export function AuthorsPage() {
    return <Page title="Authors" fetchItems={getAuthors}
        createItem={createAuthor} updateItem={updateAuthor}
        deleteItem={deleteAuthor} canManage />;
}

export function PublishersPage() {
    return <Page title="Publishers" fetchItems={getPublishers}
        createItem={createPublisher} updateItem={updatePublisher}
        deleteItem={deletePublisher} canManage />;
}

export function LocationsPage() {
    return <Page title="Locations" fetchItems={getLocations}
        createItem={createLocation} updateItem={updateLocation}
        deleteItem={deleteLocation} canManage />;
}

export function MembersPage() {
    return <Page title="Members" fetchItems={getMembers}
        createItem={createMember} updateItem={updateMember}
        deleteItem={deleteMember} canManage />;
}

export function MemberStatusesPage() {
    return <Page title="Member Statuses" fetchItems={getMemberStatuses}
        createItem={createMemberStatus} updateItem={updateMemberStatus}
        deleteItem={deleteMemberStatus} canManage />;
}

export function LibraryStaffPage() {
    return <Page title="Library Staff" fetchItems={getLibraryStaff}
        createItem={createLibraryStaff} updateItem={updateLibraryStaff}
        deleteItem={deleteLibraryStaff} canManage />;
}

export function BookIssuesPage() {
    return <Page title="Book Issues" fetchItems={getBookIssues}
        createItem={createBookIssue} updateItem={updateBookIssue}
        deleteItem={deleteBookIssue} canManage />;
}

export function BookRequestsPage() {
    return <Page title="Book Requests" fetchItems={getBookRequests}
        createItem={createBookRequest} updateItem={updateBookRequest}
        deleteItem={deleteBookRequest} canManage />;
}

export function BookRequestStatusesPage() {
    return <Page title="Book Request Statuses" fetchItems={getBookRequestStatuses}
        createItem={createBookRequestStatus} updateItem={updateBookRequestStatus}
        deleteItem={deleteBookRequestStatus} canManage />;
}

export function FineDuesPage() {
    return <Page title="Fine Dues" fetchItems={getFineDues}
        createItem={createFineDue} updateItem={updateFineDue}
        deleteItem={deleteFineDue} canManage />;
}

export function FinePaymentsPage() {
    return <Page title="Fine Payments" fetchItems={getFinePayments}
        createItem={createFinePayment} updateItem={updateFinePayment}
        deleteItem={deleteFinePayment} canManage />;
}
