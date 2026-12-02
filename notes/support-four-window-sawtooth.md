# A true four-window sawtooth with one fixed corner conic and one composite axis mark

**Physical obstruction to a purely geometric shortcut; not a counterexample to the scalar eighth bound.** There are linear-size families of actual frozen eight-root collisions in one prime \(p\)-stride matching, with four pairwise macroscopically separated normalized lengths. The same prescribed, irreducible quadratic equation in three corner scores holds on the entire family. The same prescribed growing composite modulus divides one nonzero exact recut, can be required to do so at each exact prime-power depth, and is a unit on the other recut and on every physical gap. Nevertheless sorting by the first true scalar score requires polynomially many monotone gap sections. A bounded-degree real curve inventory for that gap-versus-score graph likewise needs polynomially many members.

This sharpens the scope of the [anchored cross-window cut](support-scalar-cross-window-ap-cuts.md): a fixed equation in the **score variables** is not a fixed equation in (score index, ordinary gap), even on a genuine matching. The construction obeys the predicates of a sector that the [composite corner ideal sieve](support-composite-corner-ideal-sieve.md) is supposed to charge on a power-excess source; it does not refute that sieve.

## 1. Exact scores and the fixed equation

Fix the pure cube, a large prime \(p\), and put \(c_j=j\), \(1\le j\le4\). Write \(H\) for a positive multiple of 144 comparable to \(p\), \(X=pH\), and \(Y\) for a multiple of 48. Set
\[
 W=\frac{4760}{3}X-Y,\quad
 (U_1,U_2,U_3,U_4)=\tfrac12(Y+X,W+X,Y-X,W-X),\quad
 h_j=c_j^2 H .
\]
Take actual roots
\[
        x_j=\tfrac12(U_j/c_j+p h_j),\qquad
        y_j=\tfrac12(U_j/c_j-p h_j).
\]
They are integers by the chosen divisibilities. We restrict the compact normalized parameter range to \(H/p\) close to 1 and \(z=Y/(pH)\) close to 230. All roots are then positive of size \(O(p^2)\), and each of the four \(h_j\)'s lies in its own interval of length a small constant times \(p\), separated by \(\gg p\) from the other three. Let \(k_j=(x_j^3-y_j^3)/p\) be the genuine normalized scores. The identities
\[
 4k_j= H(3U_j^2+p^2H^2c_j^6),\qquad
 U_1^2+U_2^2-U_3^2-U_4^2=X(Y+W)=\tfrac{4760}{3}X^2
\]
give \(k_1+k_2=k_3+k_4\), since \(3^6+4^6-1-2^6=4760\). In the corner order \((a,b,c,d)=(k_1,k_3,k_4,k_2)\), the recuts are \(t=k_1-k_3\), \(u=k_1-k_4\).

For an integral polynomial independent of the source and the marks, put
\[
 B=\begin{pmatrix}21&18&9\\22686937&-28578&9\\8757&-18&9\end{pmatrix},
 \qquad (L_0,L_1,L_2)^{\mathsf T}=\operatorname{adj}(B)(k_1,k_2,k_3)^{\mathsf T}.
\]
Direct substitution gives \(48(k_1,k_2,k_3)^{\mathsf T}
 =p^2H^3 B(1,z,z^2)^{\mathsf T}\), and \(\det B=-5102228880\ne0\). Consequently the primitive part of \(F=L_0L_2-L_1^2\) is one fixed irreducible quadratic and vanishes exactly on every record. It is coprime to \(k_1-k_3\). Since it is homogeneous, the same statement holds on the original unnormalized cubic scores \(p k_j\).

## 2. Composite depth and fully genuine rows

Let \(m=\prod_{i=1}^s q_i^{e_i}\le p^{1/2-\epsilon}\), for fixed \(s,\epsilon>0\), with distinct primes \(q_i\ne p\) tending to infinity. Require \(\gcd(H,m)=1\) and \(Y\equiv (728/3)pH\bmod m\). Then
\[
                  t=\tfrac{pH^2}{4}(3Y-728pH)
\]
is divisible by \(m\), and is nonzero for our real \(z\) close to 230. Modulo each \(q_i\), the normalized **physical roots**, after division by the common modular unit \(pH\), are
\[
    (737/12,\ 725/12,\ 1361/8,\ 1329/8,\ 887/36,\ 563/36,\ 1471/16,\ 1215/16).
\]
They are distinct positive rationals. Their cubes and derivative values \(3r^2\) are pairwise distinct, all units after excluding finitely many fixed primes, and the two recut-aligned scores have distinct nonzero residues on the \(u\) axis. This last check follows also from
\[
  (4k_j/(p^2H^3))_{j=1}^4
       =(534373/12,\ 5427331/4,\ 534373/12,\ 5427331/4)\pmod{q_i}.
\]
Every ordinary physical gap is a \(q_i\)-unit. Thus the mark is on the real scalar recut, **not** a zero score or a physical \(q_i\)-stride. The original recut \(p t\) has the same valuations.

Fix a distinct free row parameter \(v\in\mathbb F_p^\times\) for each record and require \(Y/48\equiv v\bmod p\). Its four genuine raw \(p\)-rows are \(12v,-6v,4v,-3v\), obtained directly from the four centers. They are distinct outside finitely many small \(p\)'s. Any already used parameter excludes at most 16 future values of \(v\) by these scalar equalities, so at least \(c p\) choices can be greedily assigned disjointly. Thus the full physical source can be a true matching with exactly two original roots in each used \(p\)-row. These row conditions are not figure labels which could be assigned to unrelated scores.

## 3. Prescribing the scalar order independently of the ordinary gap order

Write \(H=144b\), \(Y=48V\). Choose the CRT lift \(C_0\) with \(C_0\equiv v\bmod p,\ C_0\equiv0\bmod m\), and put
\[
             V=728p b + C_0 +pm j,\qquad j\in\mathbb Z .
\]
For a target real score \(K\) in a common small fixed-fraction interval of length \(\asymp p^5\) around its value at \(H=p,z=230\), inversion of the positive square gives
\[
  Y_*(H,K)=-pH+\frac2{\sqrt3}\sqrt{4K/H-p^2H^2}.
\]
Throughout the compact rectangle of chosen \(H/p,K/p^5\), this is smooth and \(\partial_HY_*=-\Theta(p)\). Hence
\[
     \frac{Y_*(H,K)-(728/3)pH-48C_0}{48pm}
\]
is strictly decreasing with derivative of magnitude \(\asymp1/m\). Any given interval of \(H\) of length \(\asymp \sqrt p\) spans \(\gg\sqrt p/m\) consecutive choices of \(j\). For large \(p\) choose one well inside the range, avoiding, for each \(q_i\), the single class \(C_0/m+pj\equiv0\bmod q_i\). This is possible in a fixed block of more than \(s\) consecutive \(j\)'s because all the \(q_i\)'s tend to infinity. Round the exact continuous solution for \(H\) to a nearby multiple of 144 with \(\gcd(H,m)=1\), by the same bounded block argument. The resulting \(Y\) differs from \(Y_*(H,K)\) by \(O(p)\), and the resulting \(k_1\) differs from \(K\) by \(O(p^4)\), uniformly in the labels. The exact depth at \(q_i\) is \(e_i\) by the displayed formula for \(t\) and the chosen \(j\).

Now take \(R^2\asymp p\) records with \(R=\lfloor\sqrt{c p}\rfloor\), for a sufficiently small positive constant \(c\). Divide the common small fixed-fraction horizontal interval into \(R\) disjoint subintervals of lengths \(\asymp\sqrt p\), with strict separation between consecutive subintervals. Cycle through their ordered ranks \(1,2,\ldots,R\), repeating this list \(R\) times. Independently take strictly increasing targets \(K\), at spacing \(C p^4\) for a sufficiently large fixed \(C\). Small \(c\) makes all targets fit the common real interval; spacing makes the final true scores strictly increasing in the target order. Apply the inverse step to each prescribed interval and assigned native row separately.

The resulting \(h_1=H\) trajectory has total variation \(\gg pR\). Every nondecreasing subsequence has length at most \(2R-1\): it projects to a chain in the block number and the letter rank, and each successive selected index increments at least one of them. Every nonincreasing subsequence has length at most \(R\), since an individual block is strictly increasing. Therefore covering a positive fraction of these true ordered records by coordinate-monotone sections needs \(\gg R\) such sections. The bound persists for each \(h_j=c_j^2H\), or for the ordinary defect \(h_1-h_3=-8H\). It also persists if the horizontal index is any strictly order-preserving change of the scalar score, for example an exact increasing AP index when supplied. By the [bounded-degree curve decomposition](support-scalar-cross-window-ap-cuts.md#2-a-global-algebraic-carrier-cut-on-the-graph-of-index-versus-true-gap), a cover by bounded-degree curves of (true score, gap) also needs \(\gg R\) curves. This is stronger than merely having large total variation, which two interleaved monotone branches could achieve.

## 4. Frozen conditions, finite regression, and limits

The full root set \(A\) in this construction has exactly \(8R^2\asymp p\) roots, with height \(O(p^2)\). Within each true record it has eight distinct roots and no disjoint four-slot 2v2 equality in root, square or cube scores. The total ordinary and square defects and the ordinary and square differences on the \(t\) recut are nonzero. To verify over the chosen real rectangle, evaluate at \(H/p=1,z=230\). The eight root constants are those from the formula in Section 1. The least absolute disjoint 2v2 discrepancies in root, square and cube scores are respectively \(13/16,\ 181/18,\ 19/2\), all nonzero; the remaining stated defects are also nonzero by substitution. The minimum discrepancy between any sum of three positive cube constants with repetitions and any one cube constant is greater than 3800. By taking a sufficiently small fixed rectangle, every normalized root with a given role, across the **entire** source, stays in a role interval small enough for the three-positive-cubes exclusions to remain valid even across different records. This choice of compact real range still permits all the foregoing prescribed-window interpolation.

The [standard-library exact regression](../experiments/support_four_window_sawtooth_checks.py) checks the pure-cube identity, the conic, actual \(p\)-row matching at a prime, genuine \(q_i\)-unit roots/scores/derivatives, exact depth including the modulus \(47^2\cdot53\), the frozen tests, and the monotone-cover obstruction.

Only \(\asymp n\) displayed four-chord collisions are asserted. The construction is not known or claimed to satisfy an affine-hereditary extremizer's energy hypothesis; it supplies no lower bound exceeding the scalar fifth-power scale. Its exact \(t\)'s may vary: indeed \(H\mid t\), so requiring the very same nonzero \(t\) would immediately reduce this construction to divisor-many different length parameters \(H\). It does not refute the arbitrary-step AP cut, because it does not supply an AP of the required length for these scores. It specifically rules out a direct implication from one fixed bounded-degree **corner-score** equation plus a true fixed composite mark, even with all these genuine length and frozen conditions, to a subpower menu of low-variation or bounded-degree (score,ordinary gap) paths. A transfer must use the power-excess distribution or a different structural statistic.
