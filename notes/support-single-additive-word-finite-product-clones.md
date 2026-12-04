# One literal additive orientation at a finite conductor: only the product clones remain

This is a finite-field supplement to the [exact rational additive receiver](support-single-additive-word-exact-fans.md) (different proof of the target counting step). For a single complete original orientation and arbitrary static original decorations, a pointwise finite-prime additive Haar fourth Schatten upper loses only the largest native ordinary matching-product bucket, in addition to the raw bucket multiplicities. Averaging over a new independent bank of finite primes pays that product bucket and allows **sublinear** conductors down to \(Q\gg n^{1-\delta+\epsilon}\) at any fixed \(b\ge n^{1+\delta}\). This does not presume that the old prime dividing \(t\), or a previously conditioned small-\(q\) roster, satisfies that product cap. The old two-direction common-frequency theorem is separate and stronger for its two-direction word.

## 1. Pointwise statement with true raw buckets

Use exactly the old row notation, literal full additive formula and complementary exact binary divisor costs in [the integer note, §1](support-single-additive-word-exact-fans.md). Fix a finite prime \(q>3\). All evaluations in this section are residues at \(q\), but the same **exact** nonzero \(t\) and actual integer roots are retained. Keep both chord gaps and every denominator in the literal word nonzero at \(q\), and keep any original static masks. Let \(K\ge1\) cap the number of possible actual roots in each residue among the retained vertices' palette. It is enough that every employed actual root belongs to a residue class of size \(\le K\) in the original \(n\)-point palette; no regularity is otherwise assumed. Let the two normalized original vertex weights be \(\mu,\nu\). A pointwise bound for the graph of
\[
          H(E,F)=h(E)+g(F) \pmod q
\]
with arbitrary \(h,g\) on those actual vertices is
\[
 \rho^4\ll L\big[nK+\min(q,n)K^2\big](\mu_{\max}+\nu_{\max})+\tau,\qquad
 \tau=\max_{c\in\mathbb F_q}\mu\{\,jk=c\bmod q\,\}.
 \tag{1}
\]
Probabilities can also be subprobabilities obtained by deletion, by adding discarded mass in the final bound or by adjoining isolated dummy vertices to the underlying probability spaces. Here \(n\) and all the divisor costs still refer to the original integer source. The same statement holds for the full \(\mathfrak H\): its exact unary contributions can be absorbed into \(h,g\) on the live chart. Integrating (1) over arbitrary real base vertices as in the exact note, the normalized fourth Schatten mean of the literal full \(e_q(\xi\mathfrak H)\) over \(\xi\in\mathbb F_q\) is at most the fourth root of the right side of (1). Any static complex pair decoration of modulus at most one is allowed.

**Real lifting.** Prescribing one native upper/lower gap or upper score gives at most \(LnK\) actual rows: choose an actual appropriate head, then at most one or three possible native mates, at most \(K\) actual lifts for each, and finish by the complementary **nonzero exact** score. Moreover a bounded-degree curve of native raw four-tuples contains at most \(O_D(L\min(q,n)K^2)\) actual rows. On each positive-dimensional geometric component, some raw coordinate is nonconstant, and a slice at each of at most \(\min(q,n)\) physically admissible residues gives boundedly many native tuples (Bézout, including the finitely many point components). Every such tuple has at most \(LK^2\) actual lifts by choosing its two actual upper endpoints from their classes and reading the two exact lower endpoints. We never count \(\min(q,n)\) as the size of each residue class or assume that a raw tuple determines an actual row at a smaller conductor.

## 2. The genuine finite geometry: the only reciprocal obstruction

Work over the algebraic closure of \(\mathbb F_q\). The source space is again \((j,k,G,W)\), \(W=h(E)\). On any irreducible source component \(C\) where \(j,k,G\) are nonconstant, the [three independent functions](support-single-additive-word-exact-fans.md#3-no-plane-dominant-compatibility-with-a-nonconstant-source-carrier) proof remains valid: it is the two substitutions \(r=j,s=k\) with independent indeterminates, not arithmetic Bezout. Three fixed evaluations thus constrain targets whose genuine equation
\[
           (G-G')(jk-rs)=(W+g(F))(j-r)(k-s)
\]
vanishes identically on \(C\), to a bounded-degree curve in their ordinary gap plane \((r,s)\), plus finitely many fixed-gap lines at the evaluation denominators. At a finite prime we must **not** invoke the exact integer resultant receiver for a plane curve. Instead extract the additional target score as follows.

For \(r,s\ne0\), if \(A_{r,s}\) is constant on \(C\), put \(\lambda=A_{r,s}-1\). Rearranging gives the identity
\[
        k=R(j)=s+\frac{s(j-r)}{\lambda(j-r)-r}.
\]
This is a nondegenerate Möbius map, since \(r,s\ne0\); as \(j\) is nonconstant, the map \(R\) is uniquely determined by the given carrier. It satisfies \(R(r)=s\), \(rR'(r)+R(r)=0\). For \(R(z)=(az+b)/(cz+d)\) with nonzero determinant, the numerator of \(zR'(z)+R(z)\) is \(ac z^2+2ad z+bd\). In characteristic \(>2\) it vanishes identically only for a nonzero reciprocal \(R(z)=c_0/z\). Except for this case there are at most two such parameter pairs, of bounded cost \(LnK\) by a fixed gap. The reciprocal is exactly \(jk=c_0\) on the source. We can account for all such source components by \(\tau\); this is a real exception for one word, since \(A_{r,s}=0\) identically if \(jk=rs=c_0\) on the open chart.

Discard the source components with constant \(jk\) in this way. On each geometric target gap-curve component of positive degree, outside its bounded intersections with evaluation denominators, either one gap is constant and payable, or some pair of fixed source evaluations \(P_1,P_2\in C\) has \(A_{r,s}(P_1)-A_{r,s}(P_2)\not\equiv0\) on that gap curve. If none did, \(A_{r,s}\) would be constant on \(C\) for the generic \((r,s)\) of this curve, contradicting the finite list just proved. Equivalently the above Möbius over the target function field descends to the source constant field by evaluating at three distinct source \(j\)'s. After removing boundedly many exceptional points on the target gap curve, compatibility determines
\[
                G'=\frac{(GA_{r,s}-W)(P_1)-(GA_{r,s}-W)(P_2)}
                          {A_{r,s}(P_1)-A_{r,s}(P_2)} .
\]
This is a bounded-degree rational function on that curve. Therefore the compatible target triple \((r,s,G')\) lies on a bounded-degree curve. Its genuine raw lifts also lie on bounded-degree curves: on \(rs\ne0\) the squares of both native midpoint sums are prescribed by \((r,s,G',t)\), so the map from native raw coordinates has finite fibres of size at most four. The degree follows by intersecting with the bounded-degree equations of the two square roots and removing components outside the live open chart. All these actual targets are now paid by the real curve lifting of §1, including the exceptional parameter points. This dimension-one argument is the finite replacement for the integer gap-plane resultant.

Four independent actual target draws now lower-bound the expected common-neighbor mass by \(\rho^4\). At each step positive-dimensional source components with constant \(j,k,G\) are paid by the single-feature real caps in §1, and constant \(jk\) components by \(\tau\). For any remaining source component the next actual target cuts its dimension, except for total \(\nu\)-probability \(O(L[nK+\min(q,n)K^2]\nu_{\max})\) by the preceding compatibility argument. Degree and number of components are uniformly bounded over the four steps by Bézout. At the end, the zero-dimensional pieces have boundedly many phase tuples; each has \(\le LK^2\) actual lifts, using the same midpoint squares and exact complementary difference. This proves (1) with the unchanged vertex multiplicities.

## 3. A new independent bank pays the reciprocal exception

Suppose the original probability weights at this exact \(t\) are fixed **before** a new prescribed prime bank \(q\asymp Q\) is chosen. Let them have \(\mu_{\max},\nu_{\max}\ll 1/b\), where \(b\ge n^{1+\delta}\); assume \(M\le n^C\) and fix \(0<\epsilon_0<\epsilon/10\). On a polynomial-size scale \(Q\ge n^{1-\delta+\epsilon}\), always take \(Q\ge n^{c_0}\) for some fixed \(c_0>0\). A prime \(q\) is sampled uniformly from its fixed dyadic bank of \(\asymp Q/\log Q\) primes (removing \(O(1)\) old or bad primes per fixed value is harmless). Then \(K_q\le O((1+n/Q)n^{\epsilon_0})\) can be imposed at average loss \(n^{-\epsilon_0+o(1)}\) of the genuine row weights: for each fixed actual root, every other root has exact nonzero difference with only \(O_{C,c_0}(1)\) such prime factors. Hence the average bucket occupancy of that fixed root is \(\le 1+Ln/Q\). Markov **per root** then proves the weighted statement even for nonuniform vertex marginals. If \(Q>n^{1+\epsilon_0}\) one can alternatively impose full ambient injection at the same type of cost. Actual unary dead factors and actual nonzero cross denominators attach at most \(O_{C,c_0}(1)\) such primes per fixed row or pair; they may also simply be omitted on the static live chart. No exact pair failure is treated as a nonzero divisor.

For a fixed exact nonzero matching product \(d=jk\), there are divisor-many gap pairs and thus at most \(Ln\) actual rows. For a nonzero difference of exact products, again there are only \(O_{C,c_0}(1)\) bank primes. Consequently
\[
 \mathbb E_q\sum_c\mu(jk=c\bmod q)^2\ll Ln/b+L/Q,\qquad
 \mathbb E_q\tau_q^{1/4}\ll (Ln/b+L/Q)^{1/8}.
\]
This is valid on the original probability weights without requiring that the retained \(q\)-dependent subrosters be uniform; their unnormalized bucket masses only decrease. Combine with (1) and the raw pruning. The average over new \(q\) and \(\xi\in\mathbb F_q\) of normalized fourth Schatten is
\[
 \ll \left[\frac{L\,n\,\max(1,n/Q)n^{2\epsilon_0}}{b}\right]^{1/4}
               +(Ln/b+L/Q)^{1/8}+n^{-\epsilon_0+o(1)},
\]
a fixed power saving under the stated choice. The same bound up to an absolute factor holds if \(\xi=0\) is excluded. All old vertex weights are the pre-\(q\) ones, held fixed throughout the banking average; arbitrary \(q\)-dependent static pair masks do not enlarge it. In particular this is not an average on independently renormalized previously \(q\)-conditioned positive bins. Nor does it replace an average over a freely named new \(q\) by the old restricted \(p\mid t\).

The [two old native directions theorem](support-native-two-direction-additive.md) concerns a fixed nonzero linear combination of two complete words at one common old frequency, with no product cap. The present one-word theorem is not that statement. Its reciprocal exception is genuine in the original word, even for different exact products: [regression](../experiments/support-single-additive-word-finite-product-clones.js) checks 3,960 Möbius maps and 35,296 parameter calculations, and two true fully private records at \(t=4024,\ p=503\) with exact products \(1640,3149\) giving the same native product and \(H=0\bmod p\) despite live denominators and nonzero native score difference. It does not claim this fixture supplies an asymptotically large product bucket.
