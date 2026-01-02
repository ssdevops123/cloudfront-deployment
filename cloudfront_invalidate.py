import boto3
import time

def lambda_handler(event, context):
    # Initialize clients
    cf_client = boto3.client("cloudfront")
    cp_client = boto3.client("codepipeline")

    # Extract job ID from event
    job_id = event['CodePipeline.job']['id']

    try:
        # Invalidate CloudFront cache
        cf_client.create_invalidation(
            DistributionId="E3EC95SROQLEXD",
            InvalidationBatch={
                "Paths": {
                    "Quantity": 1,
                    "Items": ["/*"]
                },
                "CallerReference": str(time.time())
            }
        )

        # Notify CodePipeline of success
        cp_client.put_job_success_result(jobId=job_id)

    except Exception as e:
        # Notify CodePipeline of failure
        cp_client.put_job_failure_result(
            jobId=job_id,
            failureDetails={
                'type': 'JobFailed',
                'message': str(e)
            }
        )
        raise e

    return {
        "statusCode": 200,
        "body": "CloudFront invalidation successful"
    }