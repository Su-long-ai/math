# A08 checkpoint: three-family depth-one cross-record audit

At \(p=2053\), \(K=559=13\cdot43\), \(T=Kp=1147627\), three distinct coefficient pairs
\[
(-618,619),\quad(-165,178),\quad(-72,115)
\]
give the same exact level \(T\), with \(S=P+Q\) equal to \(1,13,43\).

At scale 3, 189 raw parameters reduce to 77 selected parameters (59/15/3 by family), giving \(n=308\), \(M=357666\), \(M/n^2=3.7703\). All 47,278 unordered cube pair sums are distinct. Exactly 77 pair-pair records differ by \(T\), none mixed-family; four orientations per record give 308 witnesses. The full ordered-chord audit gives 2,052 score rows of size 28--70, 1,090,128 nonzero carries, \(R_p(\pm T)=286\), all other supports at most 8, and exact energy
\[
8.915467556121325\times10^{-7}
=0.08457569142438935\,n^{-2}.
\]

The A02 split is \(204,44,60\). All A07 local invariants are nonzero, primitive gcds are p-units, and \(v_p(D)=1\).

Larger exact pair-sum scans at scales 5, 10, 20, 40 retain 94, 119, 129, 142 parameters, respectively, with zero mixed-family records and \(M/n^2\) between 4.65 and 28.33. All pair sums remain distinct.

Regression: experiments/a08_three_family_cross_record_audit.py

Next: seek four or more same-level coefficient families, or a same-level union with non-Sidon cube pair sums and superlinear \(T\)-translate intersection.
