package com.booksystem.borrow.repository;

import com.booksystem.borrow.entity.BorrowRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BorrowRecordRepository extends JpaRepository<BorrowRecord, Long> {
    List<BorrowRecord> findByUserId(Long userId);
    List<BorrowRecord> findByBookId(Long bookId);
    List<BorrowRecord> findByUserIdAndStatus(Long userId, Integer status);
    
    @Query("SELECT br FROM BorrowRecord br WHERE br.status = 1 AND br.expectedReturnTime < CURRENT_TIMESTAMP")
    List<BorrowRecord> findOverdueRecords();
}

