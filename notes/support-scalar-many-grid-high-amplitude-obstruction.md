# Sparse many-grid high-amplitude obstruction with no large single progression

**Status:** actual positive-coefficient pure-cubic family; obstruction to a proposed two-dimensional estimate, not to the scalar statement. This strengthens the one-dilation witness in [energy-weighted transverse thickening](support-scalar-energy-thickening-high-amplitude.md).

## 1. Actual roots and actual middle amplitude

Take \(n=Lm\) with \(L=n^{\lambda+o(1)}\), any fixed \(0<\lambda<1/4\), and put \(D=mL^2\). Pick \(L\) distinct primes \(d_i\in[D,2D]\), possible for sufficiently large \(D\) by the prime number theorem. Set \(M=2mD=2n^2\) and
\[
 A_i=d_i[1,m],\qquad A=\bigsqcup_i A_i,\qquad
 F(\alpha,\beta)=\sum_{x\in A}e(\alpha x^3+\beta x).
\]
Disjointness, and \(d_i\nmid x\) for all \(x\in A_j,j\ne i\), follow from \(m<d_i\) and distinct prime steps. Put \(q_i=d_i^3\), \(w=cM^{-3}\), and \(u=cM^{-1}\), for a sufficiently small fixed \(c>0\). The \(i\)th collection of boxes is
\[
 T_i=\bigcup_{a\bmod q_i,\,b\bmod d_i}
      \{|\alpha-a/q_i|\le w,\quad|\beta-b/d_i|\le u\}.
\]
All distances are circular. On \(T_i\) every \(A_i\) phase is within \(O(c)\) of 1, so the modulus of its own contribution is at least \(0.98m\).

Fix the actual real \(\alpha\)-offset \(\tau\in[-w,w]\) and any actual \(\beta\); for the other summands, complete orthogonality across the \(q_i\) many \(a\)'s gives
\[
 \frac{1}{q_i}\sum_{a\bmod q_i}
 \left|\sum_{x\in A\setminus A_i}e((a/q_i+\tau)x^3+\beta x)\right|^2
 \le 3n.
\]
Indeed these other roots are units modulo \(d_i\), cubing on the unit group modulo \(d_i^3\) has kernel of order at most 3, and their actual roots in \([1,M]\) inject modulo \(q_i>M\). Chebyshev removes at most \(O(n/m^2)=o(1)\) of the \(a\)'s, uniformly in these offsets, to leave \(|F|\in[m/2,2m]\). Restrict further to unit \(a\); this discards only \(1/d_i\) more. The remaining good part of \(T_i\) has measure \(\gg q_i w d_i u\asymp m^{-4}\).

The pairwise overlaps do not destroy this mass. For distinct \(i,j\), the exact circular differences between the two alpha grids are all distinct as pairs, by coprimality. The number of center pairs within \(2w\) is \(O(q_i q_j w+1)\); their alpha overlaps have total length \(O(q_iq_j w^2+w)=O(m^{-6}+M^{-3})\). The beta part has measure \(O(1/m)\) even ignoring the \(j\)-condition. Thus the sum over pairs is \(O(L^2(m^{-7}+M^{-3}/m))=o(Lm^{-4})\). We obtain
\[
 \iint_{\{m/2\le |F|\le2m\}}|F|^8\gg Lm^4
        =n^{4-3\lambda+o(1)}\gg n^3.
\]
A constant dyadic pigeonhole gives a literal dyadic middle band if desired. This is not a near-maximum phenomenon: \(|F|/n\asymp1/L\to0\), while \(m\gg n^{3/4}\). On the retained unit alpha grids the same support lies outside Wooley's conventional \(Q\le M\) major arcs: for \(r\le M\), \(q_i\nmid ra\), so \(\|r\alpha\|\ge1/q_i-rw\gg M^{-2}\), using \(q_i\asymp n^{3+3\lambda}=o(n^4)\). No random signs, unrealized grid labels, or approximated roots appear.

## 2. Structural removal needs many pieces

For any fixed \(\gamma>0\), any genuine modulus \(s\ge n^\gamma\) and residue \(b\), there are \(O(n/s+m+L)=o(n)\) roots from \(A\) on that residue. For \(s>M\) this is immediate. Otherwise at most \(O(1)\) of the \(d_i\)'s divide \(s\) (they exceed \(D\)); their blocks cost \(O(m)\). For each other \(i\), \(d_i j\equiv b\bmod s\) has at most \(m/s+1\) actual \(j\)'s. In particular the roots have no large-modulus residue carrying a positive fraction.

Fix \(0<\eta<\lambda\). An arbitrary affine integer AP with \(O(n^{1+\eta})\) terms meets \(A\) in \(O(m+L)\) roots. If its absolute step exceeds \(M\) there is at most one. Otherwise only \(O(1)\) of the primes \(d_i\) divide its step. For each other \(i\), its physical index along the AP has one residue modulo \(d_i\), and its index interval is shorter than \(d_i\), so at most one root; the exceptional blocks give \(O(m)\). Thus removing any subpower number of such APs removes only \(o(n)\) actual roots. Even arbitrary deletion of \(o(n)\) actual roots cannot remove the lower-bound mechanism: all but \(o(L)\) blocks still have \((1-o(1))m\) points, the cross-block second-moment proof still holds (same unit fibre bound), and the same boxes yield \(\gg Lm^4\) for a middle shell up to constant thresholds.

There is a separate stronger statement about removing alpha arcs. For ANY subpower number of translated combs
\[
 U(q,\beta_0,\ell)=\bigcup_{a\bmod q} (\beta_0+a/q+[-\ell/2,\ell/2]),
 \qquad q\ell\le n^{-2},
\]
including arbitrary large \(q\), the high-amplitude lower bound survives deleting their full vertical strips. To see this, let \(g=(q_i,q)\), and \(I_i=\bigcup_{a\bmod q_i}\{|\alpha-a/q_i|\le w\}\). The distinct center differences of the two grids have step \(g/(q_i q)\), each with multiplicity \(g\). At most \(O(q_iq(w+\ell)+g)\) pairs can intersect; each intersection has length \(O(\min(w,\ell))\). Hence the fraction of \(I_i\) covered is
\[
 \ll q\ell+\frac{g}{q_i}\min(1,\ell/w).
\]
For \(q\ge M^3\) this is \(O(n^{-2})\), independently of the gcd. Otherwise at most \(O(1)\) of the distinct primes \(d_i\) divide \(q\); on every other block \(g=1\), and the covered fraction is \(O(n^{-2}+q_i^{-1})\). This is uniform over translations. Summing subpower many combs, omit only \(o(L)\) exceptional indices; on the remaining blocks their deleted alpha fraction is \(o(1)\), and the deleted two-dimensional box measure is bounded by this fraction times \(O(m^{-4})\). The preceding lower bound persists.

## 3. Why this does not block the genuine scalar method

The family **is** paid by a polynomial collection of its own original alpha combs. In [the translated-comb weak-level estimate](translated-comb-local-restriction.md), take \(N=L\), \(V\asymp m\), and total nominal width \(\Lambda\asymp Lm^{-3}\). The level bound is
\[
 M^\epsilon(NV^5+nV^6\Lambda)
       \ll M^\epsilon(Lm^5+nLm^3),
\]
well within \(M^\epsilon n^5\), even uniformly for the true coefficients modulated by any fixed beta. (The family was only used to lower bound a two-dimensional shell, not to assert scalar mass outside that shell.) This distinguishes a viable **amplitude-dependent polynomial comb cover** from either ad hoc deletion of a few structured subblocks or a global \(n^3\) sparse high-tail bound. A true theorem supplying a cover with the old \(N,\Lambda\) budget for all root sets is not obtained.

Regression: \(\texttt{node experiments/verify\_support\_scalar\_many\_grid.js}\).

