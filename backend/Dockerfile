# use python:3.11-slim image
FROM python:3.11-slim

 # set working directory to /app
WORKDIR /app

# copy requirements.txt to container
COPY requirements.txt .
# install all dependencies from copied requirements.txt
RUN pip install --no-cache-dir -r requirements.txt
# copy all files from current directory to container
COPY . .

# expose port 8080 to outside world
EXPOSE 8080
# run application using uvicorn
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8080"]