# A08 checkpoint: two-family depth-one cross-record audit

For \(p=10711\), \(K=1456\), \(T=Kp=15595216\), two distinct Choudhry coefficient pairs
\[
(-1138,1142),\quad(-157,269)
\]
give the same exact level \(T\), with \(S=P+Q=4\) and \(112\).

At scale 3, deterministic local cleaning/conflict thinning retains 132 parameters (113 from the first family, 19 from the second), giving \(n=528\), \(M=883198\), \(M/n^2=3.1680\). The complete ordered-chord audit gives 10,710 score rows of size 10--45, 1,805,118 nonzero carries, \(R_p(\pm T)=522\), all other supports at most 8, and exact normalized energy
\[
5.294322443667555\times10^{-7}
=0.14759723881354153\,n^{-2}.
\]

The unordered cube pair sums are all distinct. Exactly 132 pair-pair records differ by \(T\), each is internal to one original parameter in one family, and there are zero mixed-family records. The A02 split is \(336,76,116\). All A07 primitive gcds are p-units and \(v_p(D)=1\).

Larger exact pair-sum scans at scales 5, 10, 20, 40 retain 203, 318, 457, 576 parameters, respectively, with zero mixed-family records and \(M/n^2\) between 2.56 and 8.02. Pair sums remain Sidon in every tested set.

Regression: experiments/a08_two_family_cross_record_audit.py

Next: seek three or more same-level coefficient families, or a non-Sidon cube-pair-sum set whose \(T\)-translate has superlinear intersection.
