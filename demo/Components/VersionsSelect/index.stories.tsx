import {useState} from 'react';

import {VersionsSelect, VersionsSelectControl} from '@diplodoc/components';

const versions = ['current', 'preview'];

function VersionsDemo() {
    const [selected, setSelected] = useState('current');
    const [requested, setRequested] = useState('current');

    return (
        <>
            <VersionsSelectControl
                aria-label="Documentation version"
                versions={versions}
                version={selected}
                hidden={{versions: ['preview'], label: 'Hidden'}}
                onChange={setRequested}
            />
            <button type="button" onClick={() => setSelected(requested)}>
                Apply version
            </button>
        </>
    );
}

export default {
    title: 'Components/VersionsSelect',
    component: VersionsDemo,
};

export const Controlled = {};
export const Uncontrolled = {
    render: () => (
        <VersionsSelect versions={versions} version="current" onChange={() => undefined} />
    ),
};
