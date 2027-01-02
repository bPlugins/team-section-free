import { useEffect, useState } from 'react';
import useWPAjax from '../../../../bpl-tools/hooks/useWPAjax';

const useBlocksSettings = (action, nonce) => {
	const [internalStatus, setInternalStatus] = useState(null);

	// The list after the last save. Blocks that could not be saved switch back.
	const [saved, setSaved] = useState(null);

	const { data = [], refetch = () => { }, isLoading = false } = useWPAjax(
		action,
		{ _wpnonce: nonce },
		true
	) || {};

	useEffect(() => {
		if (nonce && action) {
			refetch();
		}
	}, [nonce, action]);

	useEffect(() => {
		if (!isLoading && data) {
			setInternalStatus(status => status || '');
		}
	}, [data, isLoading]);

	const saveToBackend = async (updatedBlocksName) => {
		const before = saved || data;

		try {
			setInternalStatus('loading');
			setSaved(updatedBlocksName);

			// saveData() of useWPAjax returns nothing, so a failed save would look like a good one.
			const response = await window.wp.ajax.post(action, {
				_wpnonce: nonce,
				data: JSON.stringify(updatedBlocksName)
			});

			setSaved(response);
			setInternalStatus('success');
			return response;

		} catch (error) {

			setInternalStatus('error');
			setSaved(before);
		}
	};

	return {
		data: saved || data,
		internalStatus,
		saveToBackend,
		isLoading
	};
};

export default useBlocksSettings;
