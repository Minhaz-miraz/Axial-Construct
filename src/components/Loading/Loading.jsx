import React from 'react';
import Swal from 'sweetalert2';

const Loading = () => {
    
           
                        let timerInterval;
                      const loading=  Swal.fire({
                            title: "wait few moment!",
                            
                            timer: 2000,
                            timerProgressBar: true,
                            didOpen: () => {
                                Swal.showLoading();
                                const timer = Swal.getPopup().querySelector("b");
                                timerInterval = setInterval(() => {
                                    timer.textContent = `${Swal.getTimerLeft()}`;
                                }, 100);
                            },
                            willClose: () => {
                                clearInterval(timerInterval);
                            }
                        });
                        return loading
                    }
    
    
;

export default Loading;