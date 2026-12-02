# Independent prime marks in the same actual excessive cell

This is a refinement of the [signed-mean inverse](support-all-amplitude-mean-first-reservoir.md), in the same critical regime \(M\asymp n^2\) on a monotone, one-sign depressed cubic tail. We do **not** claim an eighth-moment upper bound. The two constructions here impose different marks and need not pick the same records.

## 1. Any bank of good labels can be used

Use the notation of the linked proof: an actual dyadic band of ratio \(\lambda\) carries \(n^{5+\delta-o(1)}\); the full eighth is \(n^{5+\Delta+o(1)}\). Write \(D=n^{o(1)}\) for the exact binary divisor cost. A label \(\ell\) prescribes a partition of the original physical chord set into at most \(H\) native bins. The conditioned walk has true record weight \(1/(n^2 N_g)\), where \(N_g\) counts the chords in that bin before the four-root filters. Let \(S\) be any subset of a typical label family on which (i) each nonzero output frequency belongs to boundedly many labels, (ii) all postconditioning deletions cost only a sufficiently small multiple of \(\lambda^4\), and (iii) the affected part of the **common** original Fourier band for deleting bad individual roots is \(o(|E|)\) for each label. Then
\[
 \sum_{\ell\in S,t\ne0}W_{\ell,R}(t)^2
 \ge |S|^2 n^{-3+\delta-o(1)}
\]
for a single size dyadic \(R\), depending on \(S\). Indeed Fubini gives for this particular \(S\) a common positive-proportion subband with good role sums for almost all its labels. The remaining signed tests are bounded below everywhere. The positive signed mean, Parseval, bounded frequency incidence, and row dyad selection give the assertion exactly as before. A **single** common subband for all possible \(S\) is not asserted or needed. The initial random role split precedes choosing \(S\); all later root and record filters are independent of the Fourier variable.

For every \(\ell\), \(\sum_tW_{\ell,R}\le 2HR/n^2\). The true full eighth self-majorant and bounded label multiplicity give \(\sum_{\ell,t}W_{\ell,R}^2\ll n^{1+\Delta+o(1)}/R^2\). Hence *one and the same* cell in \(S\) contains actual record count \(b\) and has
\[
 b\ \ge (|S|/H)n^{1+\delta-o(1)},\qquad
 R\ \le (n^2/|S|)n^{(\Delta-\delta)/2+o(1)}.                    \tag{1}
\]
If the typical family has \(N\) labels, apply (1) to the set failing the corresponding bounds with \(|S|\) replaced by \(n^{-\eta}N\), allowing sufficient subpower slack. This shows all but \(O(n^{-\eta}N)\) of that *typical* family obey these simultaneous inequalities. Preliminary atypical deletions are additional and must be counted separately. For \(n^{-o(1)}\) targets one can simply take a fixed positive proportion exceptional test (say \(N/3\)): then a positive proportion of all labels has the two conclusions with \(|S|\asymp N\).

For the original first prime one need not use just its largest dyadic. At every chosen dyadic price \(P_0\) in
\[
 \lambda^2 n^{(3-\delta)/2+\mu}\le P_0\le c\lambda^4 n^2/D
\]
with \(0<\mu<\delta\), there are \(\asymp P_0/\log n\) choices. For fixed \(0<\xi<\mu\), the total exact pair-score-collision incidence shows all but \(n^{-\xi+o(1)}\) of the primes delete at most \(n^{2+\xi}/P_0\) roots. The fourth-moment bound of those deleted roles divided by band measure is \(O(\lambda^4 n^{3-\delta+2\xi+o(1)}/P_0^2)=o(1)\). The fourth-moment amplitude floor ensures a price interval of multiplicative length \(n^{\delta-\mu-o(1)}\). For \(0<\eta<\xi\), apart from \(n^{-\eta+o(1)}\) fraction at each such scale we obtain \(b\ge n^{1+\delta-\eta-o(1)}\) and \(R\le(n^2/P_0)n^{(\Delta-\delta)/2+\eta+o(1)}\). Nonzero exact \(t\ll M^3\) supports boundedly many of these labels, so a positive proportion of labels supplies nearly linearly many **distinct** exact \(t\)'s in the size of that bank, not a \(t\) shared between scales.

## 2. Independent near-\(n\) primes, both marking honest smooth secants

Let \(k\ge2\) be fixed; choose separated dyadic prime intervals of comparable sizes \(P_1,\ldots,P_k\), and tuples \(\ell=(p_1,\ldots,p_k)\) with \(m_\ell=\prod p_i\asymp L=c\lambda^4 n^2/D\). Constant cutoffs are chosen so \(m_\ell D/n^2\) is a sufficiently small multiple of \(\lambda^4\) uniformly. The label count is \(N\asymp_k L/(\log n)^k\) and \(H=O(L)\), using **one** bin index \(g=P(x)-P(y)\bmod m_\ell\). If \(\lambda=n^{-a+o(1)}\), assume \(a<1/(4k+2)\); in particular this covers fixed or subpower amplitude. Almost all labels below retain the two relevant role sums and cost \(o(\lambda^4)\) in additional deletions. Choose a maximal band if the subpower row-size conclusion at fixed ratio is desired.

First delete physical roots duplicating a \(P\)-score modulo \(m_\ell\). Any nonzero exact score difference of polynomial height admits \(O_k(1)\) such tuples; hence the mean number removed is \(n^2/N\). Markov with subpower slack and the fourth-moment estimate of §1 show the deletion is negligible relative to the band. Scores of two distinct roots are distinct over the *composite*, not necessarily over each prime. The deleted diagonal (equal exact chord scores) costs at most \(m_\ell D/n^2\). For distinct chords in one bin with nonzero exact contrast \(t\), every \(p_i\mid t\).

Here is the nontrivial point: we may impose the full [prime smooth-secant conditions](https://github.com/Su-long-ai/math/blob/c5891c893bfd99bab1bbeff465b74a6353b2e360/notes/generic-first-prime-smooth-secants.md) at **each** component without assuming individual-prime injectivity. For \(\ell_0\) a prime in the \(i\)-th bank put \(a_j=\#\{x\in A:x\equiv j\bmod\ell_0\}\) and \(J_{\ell_0}=\sum_j a_j^2\). The sum of nontrivial physical root-pair coincidences over that bank is \(O_k(n^2)\) by counting divisors of a nonzero difference. With harmless subpower slack, typical \(\ell_0\) therefore have \(J_{\ell_0}\le n^{2+o(1)}/P_i\) (here \(P_i\le n^{1+o(1)}\)). The following bounds use the full original \(A\), so they stay valid even though the composite root deletion depends on the whole prime tuple.

* A fixed score chord class contains \(O(J_{\ell_0})\) actual chords: the residue relation \(P(y)=P(x)-g\) has bounded degree in either variable, so use \(2a_xa_y\le a_x^2+a_y^2\). This covers score zero and the at most two singular scores. Their contribution when either chord is in such a class is \(O_k(J_{\ell_0}/n^2)\): within each composite bin, summing over all possible mates cancels the denominator \(N_g\).
* Among the remaining \(\ell_0\)-score-equal ordered chord pairs, at most \(O_k(J_{\ell_0}^2)\) actual records are bad at this component: equal ordinary gaps, sums, or square gaps, any cross-chord \(P\)- or \(P'\)-coincidence, or a slope from a supplied bounded menu per smooth score. Each bounded-degree pair-to-pair relation contributes \(O(J^2)\), because the squared chord-residue weights have sum \((\sum a_j^2)^2\). Equal features have bounded fibres at a fixed smooth score; a given chord and specified slope give at most two others by Bézout. A cross-score or cross-derivative alias fixes finitely many residues for one second endpoint, and its fixed score then fixes finitely many for the other; reverse degrees are bounded as well. For a within-chord derivative alias, the first chord count is \(O(J)\) by the degree-two derivative, and, for each such chord, the matching-score chord count is \(O(J)\). All lists and exceptional primes depend only on fixed degrees (or a fixed menu size), not on a second chord to be chosen.
* Count only \(t\ne0\) here: each given bad actual four-root record has \(O_k(1)\) choices of all other component primes dividing its exact \(t\). Dividing the total population by the number of labels and using the record weight \(\le n^{-2}\) gives mean additional mass for the \(i\)-th component
\[
 n^{o(1)}P_i J_{\max}^2/(L n^2)
 \ \le n^{2+o(1)}/(P_i L).
\]
This is \(o(\lambda^4)\) with a fixed power saving when \(P_i\lambda^8\ge n^{c'}\), precisely the stated sufficient balanced range \(a<1/(4k+2)\). The singular-score term is smaller as well. Markov and the union of the finitely many filters give the typical label set. Make all deletions symmetric under exchange of the two chords. The real signed walk is therefore bounded below even on the small per-label bad portion of the Fourier band.

By (1), a positive proportion of these \(k\)-tuples have some true fixed \(t\ne0\), dyadic \(R\), and
\[
 b\ge n^{1+\delta-o(1)},\qquad
 R\le\lambda^{-4} n^{(\Delta-\delta)/2+o(1)}.                   \tag{2}
\]
All six pair-score and pair-derivative contrasts inside each four-record are units at all \(k\) primes, as are ordinary defect, square defect, four-root resultant and secant determinant. The native secants are smooth and avoid the supplied bounded slope menus at each component. At fixed/subpower amplitude and \(k=2\), both primes are \(n^{1-o(1)}\) and on a maximal band \(R=n^{o(1)}\). Thus independently selected near-\(n\) component smoothness, composite carrying and a superlinear number of actual records coexist on exactly the same cell with original weights. This is not a near-\(M\) prime or a common \(t\) for two disjoint composite labels. Whenever a componentwise forecast has *bounded algebraic fibre at each component* after an actual anchor is fixed, CRT restores a bounded residue list modulo their product and at most \((1+M/m_\ell)^d\) physical lifts in \(d\) free coordinates. It does not produce such a forecast.

## 3. A different second mark: physical gaps throughout the amplitude range

Instead label by a typical first prime \(p\asymp P_0\) and a small prime \(q\asymp Q=n^\beta\) in a separate bank, with \(P_0 Q^2\le c\lambda^4 n^2/D\) and the lower bound on \(P_0\) of §1. Choose \(2\beta<\delta-\mu\), keeping fixed slack, to obtain such a \(P_0\) for **all** admissible amplitudes. After the ordinary first-prime root-score deletion, partition true chords by
\[
 (\,P(x)-P(y)\bmod p,\ x\bmod q,\ y\bmod q\,).
\]
Now \(H=O(P_0Q^2)\), \(N\asymp P_0Q/(\log n)^2\). The exact diagonal costs at most \(H D/n^2\). At the first prime each true residue holds at most one physical root. Equal features or the cross-derivative/score exclusions or finitely many bad slopes therefore cost \(O(H/n^2)\) by the same bounded-fibre argument, since refining a bin cannot increase the fibre. Within-chord aliases and singular scores cost \(O(1/n)\). All are paid at the signed first step. The \(q\)-mark requires no deletion and no assumption about how \(A\) occupies \(q\)-residues. A nonzero exact \(t\) is divisible by \(pq\) and has boundedly many such labels.

A positive proportion of the labels have, in one true \(p,q,t,R\) cell,
\[
 b\ge n^{1+\delta-o(1)}/Q,\qquad
 R\le \frac{n^2}{P_0Q}\,n^{(\Delta-\delta)/2+o(1)} .
\]
For a bank exception of size \(n^{-\eta}N\), pay an additional \(n^{-\eta}\) in the first and \(n^\eta\) in the second estimate. Every record \((x,y),(z,w)\) has **both** physical strides \(q\mid x-z,\ q\mid y-w\), on its original four roots at its original exact \(t\); at the same time its \(p\)-secant is fully generic. There was no separate witness selected after the energy step. A graph linking \(x\) to \(z\) decomposes in actual \(q\)-classes; a fixed such edge has only divisor-many opposite \((y,w)\) since \(t\) prescribes their nonzero difference. After constant-cost role splitting and simple-edge thinning, some connected \(q\)-class has average degree \(\gg b/(nM^{o(1)})\). This is an actual physical-graph gain, not a \(q\)-secant assertion. In particular both near-\(n\) primes in §2 are scalar/smooth marks, whereas this section obtains a genuine but smaller *physical* mark; one cannot assign both properties at both prices without a new argument.

**Next obstruction.** Two generic scalar marks on smooth secants are not two zero-score physical chord representations of the kind in B07. Neither a bounded-algebraic-fibre observation nor the row cardinality provides the required weighted global saving. A matching/energy estimate must be proved on actual support and with the correct prime sizes.

[Exact-record check](../experiments/support_multimark_conditioning.js) builds both partitions, confirms simultaneous divisibility/physical gaps, retained smooth unit contrasts, the row-size cap, signed reconstruction and spectral overlap. No finite fixture is evidence for asymptotic excess.