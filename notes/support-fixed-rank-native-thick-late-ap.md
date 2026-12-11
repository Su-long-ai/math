# Late thick prime quotient progressions in an actual fixed-rank cubic score host

**Unrestricted cubic eighth moment OPEN.** This is a deterministic upper on how many genuine primary primes can have thick late APs on the **same real compact root population**. Rank is any fixed integer, all score strides and offsets are arbitrary, and the box need not be proper or balanced. The restriction of a finite-rank host to a lower-dimensional AP section does not require replanting a new host or doing successive rank reductions. A late AP given only on all of \(A\) does not automatically overlap a compact subset \(C\).

Let \(A\) be the real original alphabet of size \(n\) and polynomial height, \(T=T_8(A)\), \(W=n^8/T\), \(G=T/n^4\), and \(L=n^{o(1)}\). Assume \(T\ge n^{5+\delta}\) for some fixed \(\delta>0\). Suppose \(C\subset A\), \(|C|\ge n/L\), has actual scores in a supplied rank-\(r\) integer box
\[
             f(C)\subset s_0+\sum_{i=1}^r w_i[0,H_i-1],
             \qquad V_0=\prod_i H_i\le L W,
\]
with \(r\) fixed. Write \(S=2f(C)-2f(C)\), and use the same original \(2+2\) oriented integer lag throughout. Let \(p\asymp P\) range over a prime bank, with \(P\) a positive fixed power of \(n\) and \(W/P\ge n^\omega\) for a fixed \(\omega>0\).

Given each actual \(p\), allow a different arbitrarily translated integer AP \(I_p\), of any nonzero integer stride and length
\[
                             H_p\ \le\ G^3 n^{-\varepsilon}/P                \tag{1}
\]
for some fixed \(\varepsilon>0\). Then at most \(LPn^{-c}\) primes admit any such late AP with
\[
        \#\{t\in S\setminus\{0\}:p\mid t,\ t/p\in I_p\}\ \ge\ W/(LP).       \tag{2}
\]
Here \(c=c(r,\omega,\varepsilon)>0\), after an arbitrary sufficiently small fixed subpower loss. In particular a natural AP length \(LW/P\) has ample margin under (1) whenever \(\varepsilon<4\delta\). The bounds concern real lag names, not abstract coefficient tuples with multiplicity.

## 1. Normalize once, and remove only genuinely short coordinate axes

Fix one actual box representation for every root score in \(C\). By the polynomial-height underdetermined integral linear-system argument in [the fixed-rank occupancy proof](https://github.com/Su-long-ai/math/blob/75e01609/notes/support-fixed-rank-long-axis-cubic-occupancy.md), one may keep these representations and make all \(w_i,s_0\) polynomial-height. This is also immediate if supplied coefficients already have that height. Every actual \(t\in S\) has a representation in a fixed enlargement of the same difference box by adding/subtracting those four assigned representations. Thus we may choose one such actual witness \(z(t)\), putting all witnesses in a single box of side lengths \(H_i'=O_r(H_i)\), volume \(V\ll_r V_0\). Surplus representations were not counted. Zero-stride or unit-length coordinates can be omitted; all eventual axis thresholds absorb the constant enlargement.

Fix \(\eta>0\) sufficiently small in terms of \(r,\omega,\varepsilon\). Call axes with \(H_i'<n^\eta\) short and let \(D_s\) be their side-length product, \(D_s\le n^{r\eta}\). If (2) holds, one particular short-coordinate tuple contains at least \(m_0=W/(L P D_s)\) distinct actual AP lag points. Use the long coordinates of those points and the *same* long strides; the different short tuple for another prime only changes an affine offset. Independently, the original C-root partition by short-coordinate tuples will certify a large real span of the common remaining strides. A productive root tuple-cell need **not** be the one selected among the late lag points.

Let \(V'=V/D_s\) and let \(g\) be the positive gcd of the remaining nonzero strides. There is at least one such stride, or the chosen root slice would have more than three roots with one exact score. Put \(w_i'=w_i/g\) and \(\Sigma=\max_i |w_i'|H_i'\) on the remaining coordinates, so \(w'\) is primitive. Every root slice lies in a literal score AP of stride \(g\) and index length \(O_r(\Sigma)\). There is an actual original-energy lower here, stronger than just cubic root occupancy. Since \(|S|\ll_r V_0\le LW\), the true four-root counts give \(T_8(C)\ge |C|^8/|S|\ge T/L\). Minkowski over at most \(D_s\) short-coordinate cells leaves some actual root slice \(C_*\) with \(T_8(C_*)\ge T/(L D_s^8)\). For this slice the rank-one score AP inverse gives \(L\) true raw progression pieces with a common raw pitch and index lengths \(O_f(1+\Sigma^{1/3})\); hence \(|C_*-C_*|\ll L(1+\Sigma^{1/3})\). This compares differences of pieces using the same pitch but any real origins. The [original raw-projection upper](https://github.com/Su-long-ai/math/blob/b82095cf/checkpoints/original-cubic-eighth-raw-projection-slices.md) on that exact slice gives \(T_8(C_*)\le L|C_*|^4|C_*-C_*|\le L n^4(1+\Sigma^{1/3})\). Therefore
\[
                         \Sigma\ \gg\ \frac{G^3}{L D_s^{24}} .           \tag{3}
\]
No ratio-extremal replacement of \(A\) or \(C\) was made, and no real AP occurrence supply on \(C_*\) is needed for this span certificate. For completeness that inverse uses the fixed cubic real interval inverse \(O((g\Sigma)^{1/3})\) for each component, and nearest-root CRT covering of its score congruence by \(L\) raw residue classes of common pitch \(\gg g^{1/3}\), all classes aggregated. It does not require a prime stride.

Exclude the \(L\) primes dividing the actual fixed integer \(g\), not a \(p\)-dependent gcd. For any one chosen short coordinate tuple, subtract its score contribution \(b\) from the original lag \(t\). The normalized genuine values \((t-b)/g\) in the AP come from solving \(p(a+d j)\equiv b\bmod g\); since \(p\nmid g\), its nonempty \(j\)'s are in one class modulo \(g/\gcd(g,d)\). Consequently the resulting long coordinate witnesses satisfy
\[
       w'\cdot z = b'_p+D_p j',\qquad
       D_p=p|d|/\gcd(g,d)\ge p,\quad
       j' \text{ in an integer interval with at most }H_p\text{ terms}.    \tag{4}
\]
Negative steps can be reversed. The affine normalized residue need not be zero, but the difference of any two actual points is divisible by \(p\) on the same \(w'\)-score. The choices of \(b,I_p\) and their coefficients may depend arbitrarily on \(p\); the remaining \(w'\) and box do not.

## 2. Full affine span and determinant-coset count

Let \(d\ge1\) be the number of remaining long axes. For a fixed \(p\) let \(Z_p\) be the actual witnessed long points in (4), with \(m\ge m_0\). Their differences lie in the symmetric convex body
\[
  K=\prod_i[-H_i',H_i']\ \cap\ \{|w'\cdot z|\le D_p H_p\}.
\]
Slicing along an axis attaining \(\Sigma\) gives
\[
           \operatorname{vol}_d(K)\ll_r V'\min(1,D_p H_p/\Sigma).
\]
The ambient congruence kernel \(\Lambda=\{z\in\mathbb Z^d:w'\cdot z\equiv0\bmod D_p\}\) has determinant \(D_p\), since \(w'\) is primitive. This remains true for composite \(D_p\). Suppose \(Z_p\) spans dimension \(d\). Pick one point and \(d\) independent differences of actual points. They generate a lattice \(\Lambda_0\subset\Lambda\) whose fundamental half-open cell lies in \(dK\). In each coset of \(\Lambda_0\) in the ambient affine \(\Lambda\)-coset, the disjoint translates of that cell by the actual points lie in a fixed translate of \((d+1)K\). The boundary contributes no extra term because the cells are half-open and have full volume. Multiplying by the exact index \([\Lambda:\Lambda_0]=\det\Lambda_0/D_p\) yields
\[
                  m\ll_r V'\min(1/D_p,H_p/\Sigma).                        \tag{5}
\]
In particular if no independent actual differences exist, do not apply this full-dimensional bound. No assumption that the supplied AP modulus is small relative to the Euclidean box was used; the same argument pays very large strides.

By (1), (3) and \(V'/m_0\ll L P\), the bound \(V'H_p/\Sigma\) is \(o(m_0)\), as long as \(24r\eta<\varepsilon/2\) with enough subpower slack. Thus all remaining alleged good primes have \(Z_p\) in a proper affine \(k\)-plane, \(1\le k<d\) (since \(m_0\to\infty\)). The plane itself may depend on every actual input choice and on \(p\); we never enumerate its coefficients.

## 3. Deficient affine span: one short physical difference, any fixed rank

For each possible \(k\), sort the surviving side lengths \(H_i'\) decreasingly. Some projection of a \(k\)-plane onto \(k\) coordinates is injective, so a \(k\)-plane can have at most the product of the \(k\) largest \(H_i'\) integer witnesses in the box. Choose a positive scale \(B_k\), **independent of \(p\)**, such that
\[
     \prod_{i=1}^k\min(H_{(i)}',B_k)=m_0/C_r, \qquad
     J_i=\max(1,\lfloor\min(H_i',B_k)\rfloor).
\]
A sufficiently large fixed \(C_r\) will be chosen momentarily. If the maximum of this product is smaller than \(m_0\), there is no such \(k\)-dimensional section to consider. Otherwise continuity gives \(B_k\), and \(B_k\ge(m_0/C_r)^{1/k}\). All side lengths here are at least \(n^\eta\) by construction and \(m_0\ge n^{\omega-r\eta-o(1)}\). Thus even the *smallest* \(J_i\) is a fixed positive power of \(n\) if \(\eta\) is small enough.

Partition each integer axis into \(J_i\) almost equal integer blocks; choose their walls at half-integers so no actual point lies on a wall. A \(k\)-plane sees at most
\[
          \sum_{\substack{I\subset[1,d]\\|I|\le k}}\prod_{i\in I}(J_i-1)
                \ \ll_r\ \prod_{i=1}^k J_{(i)}
\]
such cells: restricting the walls to the affine plane gives \(d\) families of parallel hyperplanes. Insert families one by one and use the standard region recurrence on each new hyperplane, where the other families restrict to parallel families and the dimension drops by one. A family constant on the plane makes no cut; coincident cuts only decrease the count. Actual points are in open cells, so there is no separate boundary-cell multiplier. Choosing \(C_r\) larger than this constant forces two *different actual lag names* into one cell.

Their integer difference \(u\) has \(|u_i|\ll H_i'/J_i\), and \(\mathbf w'\cdot u\ne0\) because their actual normalized scores are different. Moreover \(p\mid\mathbf w'\cdot u\) by (4). Across all adaptive planes and all primes, for this \(k\) the possible \(u\)'s lie in **one fixed** box of size
\[
      O_r\!\left(\frac{V'}{\prod_{i=1}^d J_i}\right)
          \ll_r \frac{V'}{m_0 n^{c_r}}\ll LP n^{-c_r}.
\]
Indeed the top \(k\) factors are comparable to \(m_0\) up to \(r\)-constants; each extra factor has a fixed power size, and there is at least one. Each nonzero \(\mathbf w'\cdot u\) has polynomial height and names at most \(L\) primes in the bank. Sum over the fixed \(k\)-palette. This proves the claimed power-small prime count with no orientation-dependent plane factors or square-root cancellation assumptions.

For \(r=2\) without short axes the deficient plane is an ordinary thin integer line. One can explicitly read its primitive displacement in the tighter box \(|u_i|\ll H_i' LP/W\). If its score step is prime to \(p\), actual line positions are \(p\)-spaced; shortening then reduces the true longest-axis theorem to a one-dimensional host. The small-grid proof above covers both arithmetic cases at once: it takes a physical difference rather than postulating that a primitive vector inherits \(p\)-divisibility.

### Power-small occurrence fraction

One can lower the distinct-label threshold throughout to \(n^{-\eta/4}W/(LP)\), with \(\eta=\min(\varepsilon,\omega)/(100r)\), up to the same harmless subpower conventions. This lowers \(m_0\) by \(n^{-\eta/4}\). In (5) the relative bound is still \(L n^{-\varepsilon+24r\eta+\eta/4}\). For the small-grid step \(B_k\) remains larger than \(n^\eta\) by a fixed margin (choose the constant \(C_r\) as before), so the extra bottom factor is \(n^\eta/L\) and the number of exceptional primes is \(\ll LP n^{-3\eta/4}\). Thus away from a power-small bank, every allowed late AP captures only \(L n^{-\eta/8} n^4/P\) actual compact-stock occurrences, by the same Cauchy with the original matched bound. The exponent may be decreased slightly to absorb all slowly growing losses.

## 4. Application to the same original population, and what overlap is needed

Let \(r_{4,C}(t)\) count the true \(C\)-quartet occurrences. For typical prime \(p\), \(\sum_{p\mid t,\ t\ne0}r_{4,A}(t)^2\ll LT/P\) by divisor averaging on the **original** matched mass. Thus any late actual AP satisfying (1) and capturing \(\ge n^4/(LP)\) occurrences from the same \(C\) must satisfy (2), since
\[
    \#\{\text{captured genuine }t\}
          \ \ge\frac{(\sum_{\rm captured}r_{4,C}(t))^2}
                       {\sum_{p\mid t,\ t\ne0}r_{4,A}(t)^2}
          \ \gg \frac{W}{LP}.
\]
By the nonzero occurrence argument in [the main marked-lag theorem](https://github.com/Su-long-ai/math/blob/c92bd5fa/checkpoints/original-squarefree-marked-lags-beyond-self.md), this is a subpower fraction of the genuine compact-stock occurrence mass for \(P<n^{2-\epsilon}\). In particular if the whole actual \(A\) lies in the fixed-rank host, no restriction of the supplied occurrence condition is needed. No estimate on signed cancellation of the surviving distinct lag values is made here.

For a compact proper subset \(C\), full-\(A\) AP concentration and separate positive compact occurrence mass do not by themselves imply overlap. One exact transport that **is** valid is a near-total *same modular selector*: for the frozen \(p\)-occurrence laws \(\lambda_{p,C}=\nu_{p,C}/\|\nu_{p,C}\|_1\), \(\lambda_{p,A}=\nu_{p,A}/\|\nu_{p,A}\|_1\), the pointwise physical inequality \(\nu_{p,C}\le\nu_{p,A}\) survives every quotient-folding and positive convolution. If \(\|\nu_{p,C}\|_1\ge L^{-1}\|\nu_{p,A}\|_1\), a particular modular selector whose complement has \(o(1/L)\) mass on \(\lambda_{p,A}\) has \(o(1)\) complement on \(\lambda_{p,C}\) as well; for a fixed \(k\)-fold convolution the required input loss is \(o(1/L^k)\). Pointwise domination also carries \(\ell^2\) **upper** bounds on the folded laws with the corresponding subpower loss, not \(\ell^2\) lower bounds arising on the discarded \(A\setminus C\) stock. Any robust modular-to-real late AP inverse used afterward should be reapplied to this exact \(C\) law, with its own parameters and slack. A separately supplied fixed-fraction late real AP on \(A\) cannot simply be intersected with \(S\).


### A full-alphabet case with no overlap problem

If the whole original \(f(A)\) is covered by a subpower number of **translates of one common fixed-rank score box** of volume \(LW\), the same conclusion applies directly to the full original occurrence law. Assign each actual root to one covering translate and one coordinate witness. The Minkowski step certifies (3) on some actual \((\text{translate},\text{short-coordinate tuple})\) root cell, losing only another subpower factor. Each actual \(2+2\) lag belongs to one of a subpower number of translates of the common difference box, indexed by its four actual cluster choices. For a particular \(p\), keep the most populated translate among its distinct accepted lag names (and then freeze the short coordinates as above), losing at most a subpower factor in \(m_0\). The same common normalized long strides apply to every such translated legacy stock, and steps (4)–(5) and the fixed small grid remain unchanged. This can use measured late AP capture on all of \(A\) without any compact-subset transfer. A cover with different stride directions does not have this property: taking all cross-four-root sums could multiply the volumes and destroy the proof.

### Same nonzero compact occurrence law via the auxiliary diffusive sieve

This supplies a precise case where the preceding overlap requirement can be met without postintersecting an \(A\)-progression. For a typical primary \(p\), freeze the two positive **nonzero occurrence** laws
\[
 \nu_{p,B}(u)=1_{u\ne0}r_{4,B}(pu),\quad
 U_{p,B}=\sum_u\nu_{p,B}(u),\quad
 \lambda_{p,B}=\nu_{p,B}/U_{p,B},\qquad B=A,C.
\]
For \(P<n^{2-\epsilon_0}\) Cauchy on actual binary residue scores gives \(U_{p,C}\gg n^4/(LP)\) after deleting exact zero; typical original divisor averaging gives \(U_{p,A}\ll L n^4/P\). Thus \(\lambda_{p,C}\le L\lambda_{p,A}\) pointwise on the **exact same divided lag**. Its effective support satisfies
\[
 W_{p,C}:=\Bigl(\sum_u\lambda_{p,C}(u)^2\Bigr)^{-1}\gg W/(LP)
\]
by the original \(A\)-matched divisor upper. Also \(W_{p,C}\ll L W/P\) at typical \(p\) by independently using \(|S|\ll LW\) and counting nonzero label divisors to get \(|S\cap(p\mathbb Z\setminus\{0\})|\ll LW/P\). The lower effective-support bound alone suffices for the inverse capacity.

Suppose the actual \(\lambda_{p,A}\) has an RMS width \(R_p\) (about any chosen center, and with a unit additive reading of the **actual** quotient) on a positive fraction of an auxiliary once-prime bank of scale \(Q\). Then the same mean square about the same center on \(\lambda_{p,C}\) is at most \(L R_p^2\). By the [arbitrary-positive-weight diffusive inverse](https://github.com/Su-long-ai/math/blob/b82095cf/checkpoints/original-robust-modular-progression-four-root-receiver.md) on this one exact \(\lambda_{p,C}\), a fixed positive fraction of the \(C\)-occurrences is in a real late AP of length \(LR_p\), provided
\[
             Q\gg L\max\{R_p,R_p^2 P/W\}
\]
with fixed power slack. Indeed the diffusive time is \(\max(\log n,(L R_p/W_{p,C})^2)\) up to constants and subpower factors, distinct genuine auxiliary primes have bounded divisor multiplicity, and the condition here pays the actual number of auxiliary primes \(Q/L\). The moduli, centers and units can be chosen for each primary \(p\), but within its inverse the compact law is frozen before summing the auxiliary bank. Nonunit readings must reduce to their true denominator first; they do not supply a once-prime bank.

If in addition \(R_p\le G^3 n^{-\varepsilon}/P\) by a fixed margin, the genuine compact-host upper rules out this combined RMS condition on all but \(LPn^{-c}\) primary primes. For \(P=n^{2-\nu}\), \(Q=n^{1+\mu}\), the auxiliary square-root boundary \(\sqrt{QW/P}\) lies below the geometric late AP cutoff with fixed slack whenever \(\mu<7\delta+\nu\) by a fixed margin. If \(Q=n^{2-\nu'}\) instead, the same comparison holds for \(7\delta+\nu+\nu'>1\) by a fixed margin. This conclusion is still a restriction on externally obtained **measured RMS supplied on the actual occurrence law**. It does not improve the diffusive inverse at its own equality boundary and does not assert that a mixed or matched fourth-moment distribution supplies these RMSs.


### If only the true matched law is available

There is a different, weaker bridge from the genuine normalized matched law \(\mu_{p,A}(u)\propto r_{4,A}(pu)^2 1_{u\ne0}\). For any nonnegative test \(g(u)\),
\[
                \mathbb E_{\lambda_{p,C}}g
                    \ll L\big(\mathbb E_{\mu_{p,A}}g^2\big)^{1/2}.        \tag{6}
\]
Apply Cauchy to \(\sum_{u:pu\in S} r_{4,C}(pu)g(u)\), bounding one factor by the matched square integral and the other by \(|S\cap p\mathbb Z|^{1/2}\). The actual normalizations \(U_{p,C}\ge n^4/(LP)\), matched \(M_{p,A}\le LT/P\), and \(|S\cap(p\mathbb Z\setminus\{0\})|\le LW/P\) give (6). Thus a **fourth** centered-residue moment of width \(R\) on the true matched law suffices for an RMS of width \(LR\) on \(\lambda_{p,C}\). Only a matched *second* moment of width \(R\) costs \(L(qR)^{1/2}\) in resulting occurrence RMS, by the actual bound \(|\text{centered residue}|\le q/2\). A matched near-unit real phase deficit \(\eta\) similarly gives width only \(Lq\eta^{1/4}\). The corresponding modular interval miss costs the square root of its matched-law probability. These are genuine weighted transfers, not claims that a positive \(T/(LP)\) crossed reading is a near-unit hypothesis, or that an arbitrary mixed signed weight is the true matched law.


## Finite verification scope

[GitHub Actions 48805798072, job 150055663519](https://github.com/Su-long-ai/math/actions/runs/48805798072/job/150055663519), PASS at 24546a198362fc0bcc02df5259b254698bba6268. The hostile section regressions use **actual cubic root histograms** with rank 2, 3, and 4 coefficient boxes, see true deficient ranks \(1,2,3\) and separate truly full-affine sections, and produce nonzero literal short score differences \(184,165,350\) bearing their actual prime marks. In the shifted example a nonzero frozen raw coefficient digit \(b=6\) leaves 14 exact normalized lag names in a step-15 progression; the actual \(A\)- and \(C\)-occurrence masses are 9,070 and 2,122, and their same centered residue second moments are 79.56 and 81.74. Thus the restriction can genuinely **increase** the normalized RMS, even though its density-domination bound holds. Finite cases verify identities, not the asymptotic upper or any actual excess.

[GitHub Actions 48806120249, job 150056818056](https://github.com/Su-long-ai/math/actions/runs/48806120249/job/150056818056), PASS at afd640e77f2472b2c3b93f6c42ab6f1ba0d617d4, additionally checks the actual same-root Minkowski energy cut and the Cauchy transport from a matched fourth moment. The genuine compact histogram has eighth moment 291,470; its five short-coordinate root cells have best-slice eighth moment 2,716. That root cell is 0 while the occupied late lag cell is 6, illustrating why those choices need not overlap.
