# Two exact residue conditionings force almost full heavy four-root mass

Let \(P\in\mathbb Z[x]\) be a fixed cubic, \(A\subset[1,M]\cap\mathbb Z\), \(|A|=n\), \(M\asymp n^2\), and \(F(\alpha)=\sum_{x\in A}u_xe(\alpha P(x))\) with \(|u_x|\le1\). All assertions are about this same actual \(A\) and its true scalar frequencies. They cover any fixed proportion \(\lambda>0\), not only phases near full coherence. The unrestricted eighth and pointwise \(c_t\) still do not follow.

Let \(c_t\) count ordered quadruples of **four pairwise distinct actual roots** for
\[
 P(x)-P(y)-P(z)+P(w)=t.
\]
Write \(D=\max(1,\sup_{g\ne0}\#\{(x,y)\in A^2:P(x)-P(y)=g\})\). The true nonzero binary cubic divisor bound gives \(D\ll_{P,\epsilon}M^\epsilon\). Put
\[
 H(L)=\sum_{t\ne0:\,c_t>L}c_t .
\]
The definition excludes \(t=0\), which is removed exactly, not counted by a divisor bound.

## 1. A weighted signed conditional walk

Take actual records indexed by \(i\), integer frequencies \(\omega_i\), complex coefficients \(a_i\) with \(|a_i|\le1\), and positive weights \(b_i\) whose total is at most one. Write \(U(\alpha)=\sum_i b_i a_i e(\omega_i\alpha)\), and \(B_r=\sum_{\omega_i\equiv r\bmod q}b_i\). For any integer \(q\ge1\) define the **nonzero** signed walk
\[
 \mathcal C_q U(\alpha)=
 \sum_{r:B_r>0}\frac{1}{B_r}
 \sum_{\substack{i,j:\ \omega_i\equiv\omega_j\equiv r\bmod q\\
                   \omega_i\ne\omega_j}}
 b_i b_j a_i\overline{a_j} e((\omega_i-\omega_j)\alpha).
\]
This is real, has no constant term, and admits the displayed exact representation of base weights of total at most one (bound the inner base weight by \(B_r^2\)). Its support is \(q\mathbb Z\setminus\{0\}\). If \(\Delta=\max_\omega\sum_{\omega_i=\omega}b_i\), then
\[
 \mathcal C_q U(\alpha)\ \ge\ |U(\alpha)|^2-q\Delta                 \tag{1}
\]
pointwise: Cauchy across residue classes bounds the untrimmed sum of squared class polynomials below by \(|U|^2/\sum b_i\ge|U|^2\). The removed zero-frequency portion is a sum of nonnegative squares, bounded in each class by \(B_r^{-1}\sum_{\omega\equiv r}(\sum_{i:\omega_i=\omega}b_i)^2\le\Delta\). Within one fixed residue class the weight of an individual new record is at most \(\min(b_i,b_j)\). This last observation, not just signed Fourier positivity, is needed for deletions.

## 2. Same-A two-prime iteration

Fix constants \(0<\lambda\le1\), \(0<\rho<1\), and \(1\le L\le n^{2-\rho}\). For suitable constants depending only on these data and the fixed height comparison, if
\[
        H(L)\ \le\ c_{\lambda,\rho,P}\frac{n^4}{D\log(2n)},       \tag{2}
\]
then for sufficiently large \(n\)
\[
                 |\{\alpha:|F(\alpha)|\ge\lambda n\}|
            \ll_{\lambda,\rho,P}\frac{D\,L\,(\log(2n))^2}{n^4}.    \tag{3}
\]
The same proof only needs (2) on those heavy \(t\) divisible by at least one real prime in the first chosen range below.

Use as first records the genuine ordered root pairs of **nonzero** score difference \(g=P(x)-P(y)\), with base weight \(1/n^2\), phase coefficient \(u_x\overline{u_y}\). Their polynomial \(U\) differs from \(|F/n|^2\) by a real constant \(O_P(1/n)\), since a cubic has at most three roots at a given value. Thus \(|U|\ge\lambda^2/2\) on the original band \(E=\{|F|\ge\lambda n\}\), for large \(n\). Its maximum base-weight atom is \(D/n^2\).

Choose a first prime range \(p\asymp_\lambda n^2/D\), with endpoints sufficiently small fixed multiples of \(n^2/D\) that \(pD/n^2\le\lambda^4/16\). It has \(\gg_\lambda n^2/(D\log n)\) primes by the prime number theorem on a fixed-ratio interval; \(D\le n^{o(1)}\), so these primes are polynomially large. Each first walk \(U_p=\mathcal C_p U\) is then \(\ge c_\lambda>0\) on the same \(E\). Every record of \(U_p\) is a true ordered pair of ordered root pairs, its nonzero score difference is \(t=g-g'\in p\mathbb Z\), and its base weight is \(\le1/n^2\) by the last observation of §1.

Delete from \(U_p\) all records with a repeated root, and all four-distinct records of levels \(c_t>L\). Across all first primes, the total base weight deleted is
\[
     O_P\big((n^3+H(L))/n^2\big).                                \tag{4}
\]
Indeed there are \(O(n^3)\) actual ordered four-root records with a repetition and the heavy distinct records are counted by \(H(L)\). Any nonzero score \(t\), bounded by \(O_P(M^3)\), has only \(O_P(1)\) prime factors of the first range. This is applied to each actual ordered pair of root pairs, regardless of its coefficient weight. The deleted phase polynomial is bounded in modulus by its deleted base weight. Therefore (2), (4), and Markov leave \(\gg_\lambda n^2/(D\log n)\) first primes whose remaining polynomial \(V_p\) has \(|V_p|\ge c'_\lambda>0\) on the entire original \(E\). The first score atom weight after trimming is \(\le L/n^2\). No estimate of the true fourth energy of an ordinary \(p\)-chord matching is used here.

Take a second range \(q\asymp_\lambda n^2/L\), again sufficiently small that \(qL/n^2\le(c'_\lambda)^2/2\). It has \(\gg_{\lambda,\rho}n^2/(L\log n)\) primes. For every good \(p\) and such \(q\ne p\), the second walk \(W_{p,q}=\mathcal C_q V_p\) is real and \(\ge c''_\lambda>0\) on the same \(E\) by (1). Its genuine frequencies are nonzero differences of two first scores, hence belong to \(pq\mathbb Z\setminus\{0\}\) and have height \(O_P(M^3)\). Its total base weight is at most one, hence \(\|W_{p,q}\|_2\le1\).

For completeness, let \(\mathcal I\) index these ordered pairs of distinct primes; the possible common \(p=q\) removes at most a negligible fraction. Every nonzero frequency \(\nu\) is shared by at most \(K_{\rho,P}=O_{\rho,P}(1)\) ordered pairs from \(\mathcal I\), since both primes are at least a fixed power of \(n\) and divide \(\nu\). Parseval and Cauchy on those actual labels give
\[
 \left\| |\mathcal I|^{-1}\sum_{(p,q)\in\mathcal I}W_{p,q}\right\|_2^2
 \le K_{\rho,P}|\mathcal I|^{-2}\sum_{(p,q)}\|W_{p,q}\|_2^2
 \le K_{\rho,P}/|\mathcal I|.
\]
The average is bounded below by \(c''_\lambda\) on \(E\), proving (3). There is no zero-mode variance and no triangle estimate at overlapping nonzero frequencies. Each iteration removes **identical exact score labels**, not just diagonal record indices.

## 3. Main-strength consequence on a hypothetical fixed-ratio counterexample

Fix \(0<\delta<1\), and suppose \(|E|\ge n^{-3+\delta}\). Set \(L=n^{1+\delta/2}\) in (3) and take the divisor exponent for \(D\) small relative to \(\delta\). It follows that
\[
 \sum_{\substack{t\ne0,\ c_t> n^{1+\delta/2}\\
                  t\text{ has a prime divisor in the first range}}}
        c_t \gg_{\lambda,\delta,P} \frac{n^4}{D\log n}=n^{4-o(1)}. \tag{5}
\]
All the records counted on the left have four distinct roots in the same original \(A\). They lie on at most \(n^{3-\delta/2}\) exact levels. This is stronger than the mass lower bound \(n^{3+\delta-o(1)}\) obtained just from \(T_8\ge n^{5+\delta-o(1)}\) and the trivial pointwise \(c_t\ll M^\epsilon n^2\). In particular if the genuinely high exact-level mass satisfies \(H(n^{1+\eta})\le n^{4-\sigma}\) for each fixed \(\eta>0\) and some \(\sigma=\sigma(\eta)>0\), then the full actual fixed-ratio band is paid at scale \(M^\epsilon n^5\). The proof of this last assertion may shrink intermediate divisor exponents depending on \(\eta,\sigma\) and use (2) for all sufficiently large \(n\).

One can require a genuine additional exclusion at the first prime in (5): all six pairwise differences of the four original scores are nonzero mod that prime. First remove the \(O_P(1)\) roots on the fixed noninjective part of the cubic. For each first prime delete from \(A\) roots involved in an equality of original scores modulo \(p\). Summed over first primes, the count of such lost roots is \(O_P(n^2)\), by the bounded number of these large prime factors of each nonzero binary score difference. Hence on all but a negligible fraction of first primes \(o(n)\) roots are lost, making the resulting \(P(A'_p)\bmod p\) injective. Rerun (1)–(4) with actual first records from \(A'_p\) and normalization still \(n^2\). On \(E\), \(|F_{A'_p}|\ge\lambda n-o(n)\), so the same pointwise constant remains. Repeat the tail argument where admissible heavy records must satisfy the new exclusion. The global number of deleted weighted occurrences is again bounded by the number of actual admissible records divided by \(n^2\), times \(O_P(1)\). Thus the lower bound persists with at least one first prime \(p\mid t\) but \(p\nmid P(x_i)-P(x_j)\) for every \(i\ne j\). It does not presume a large common conductor of two chords, so it is not one of the previously paid large-common-conductor branches.

## 4. Scope and next arithmetic test

The first comparison conditions an actual **two-root score list of \(n^2\) records**, not the ordinary root matching of \(n\) records. This is why the first modulus is near \(n^2\), and why a second modulus near \(n^2/L\) is possible after proving a light-level condition. The same-level positive convolution over individual ordinary stride tests requires one to pay zero modes at the product scale; here both zero modes are explicitly removed before retaining the band lower. The method does not assert that the heavy tail (5) is impossible. The direct discriminating question is whether a subpower fraction of all real four-distinct signed cubic records can populate \(c_t>n^{1+\eta}\) **while their exact scores carry a large prime near \(n^2\) and all six cross-root scores remain units there**. It suffices to contradict this dense actual-record scenario, rather than bound every individual \(c_t\) or assume uncorrelated independent prime matchings.

## 5. Uniform amplitude bookkeeping near the upper range

Fix \(\rho>0\) and \(0\le\sigma<\min(1/8,\rho/8)\), and allow \(n^{-\sigma}\le\lambda\le1\), \(1\le L\le n^{2-\rho}\). Choosing the exponent bounding \(D\) smaller than the fixed margins, the same proof with absolute fixed constants gives
\[
 \begin{gathered}
 H(L)\le c_{\rho,\sigma,P}\frac{\lambda^8 n^4}{D\log(2n)}
 \quad\Longrightarrow\quad
 |\{|F|\ge\lambda n\}|\ll_{\rho,\sigma,P}
      \frac{D L\,\lambda^{-28}(\log(2n))^2}{n^4},               \tag{6}\\
 \int_{\{\lambda n\le |F|<2\lambda n\}} |F|^8
       \ll_{\rho,\sigma,P} D L\,\lambda^{-20}n^4(\log(2n))^2.  \tag{7}
 \end{gathered}
\]
Here \(p\asymp\lambda^4 n^2/D\) to pay the first zero mode, and \(q\asymp\lambda^8 n^2/L\) to pay the second. Both ranges are polynomially large under the stated strict margins. Their numbers of primes are \(\gg \lambda^4 n^2/(D\log n)\) and \(\gg \lambda^8 n^2/(L\log n)\). The initial \(O_P(1/n)\) in \(U\) is \(o(\lambda^2)\), the first lower is \(\gg\lambda^4\), and the repeated-root loss \(O(n)\) in (4) is \(o(\lambda^8 n^2/(D\log n))\), since \(\sigma<1/8\). Thus trimming requires at most a small constant times \(\lambda^8 n^4/(D\log n)\) true heavy-record mass. The second lower is \(\gg\lambda^8\), which gives the \(\lambda^{-16}\) norm-square loss in addition to the \(\lambda^{-12}\) prime-pair count loss. Multiplying by \((2\lambda n)^8\) gives (7). The optional deletion of roots whose scores coincide mod \(p\) still works: the average number of such roots per first prime is \(O(D\lambda^{-4}\log n)=o(\lambda n)\) under these same margins.

For example fix \(0<\delta<1\) and suppose the *actual indicated dyadic band* contributes at least \(n^{5+\delta}\), with \(\lambda\ge n^{-\delta/80}\). Set \(L=\lambda^{20}n^{1+\delta/2}\ge n^{1+\delta/4}\) (ignore harmless rounding) and \(\rho=1/3\). Since \(L\le n^{3/2}\), the claimed conditions on \(L,\sigma\) apply. The conclusion (7) would be \(O(D(\log(2n))^2 n^{5+\delta/2})\), impossible for large \(n\). Thus that actual band forces the corresponding heavy mass at least \(\gg\lambda^8 n^4/(D\log n)\); its first-prime and all-crossing-unit selections can be retained. This conclusion does **not** follow from a global eighth excess without knowing its dyadic amplitude. The elementary cubic fourth moment only locates a relevant excess band above roughly \(n^{3/4+\delta/4-o(1)}\), outside the automatic range of this example. Equivalently, without specifying which band dominates, the theorem establishes necessary arithmetic conditions only for the upper amplitudes it actually tests.

## 6. Unconditional fixed-ratio bound from the actual ordinary footprint

For every fixed \(0<\lambda\le1\), let \(B=\min(|A-A|,|A+A|)\). Then
\[
  |\{|F|\ge\lambda n\}|
       \ll_{P,\lambda,\epsilon} M^\epsilon \frac {B}{n^4},
  \qquad
 \int_{\{|F|\ge\lambda n\}}|F|^8
       \ll_{P,\lambda,\epsilon} M^\epsilon B n^4.               \tag{8}
\]
There is no assumption on \(|2A-2A|\), any physical window, or the heavy tail (2). In particular any fixed power saving in either ordinary pair sumset yields the same fixed power saving below \(n^6\) on this Fourier band. This does not assert a power saving in \(B\) for arbitrary critical \(A\).

For the \(|A-A|\) branch, start with the actual \(|F/n|^2\) pair records, deleting the ordinary gaps \(h=0\) at a cost \(O(1/n)\). Mark each record with its true ordinary signed gap \(h=x-y\). In the first application of (1), condition on **both** the marker and the score modulo \(p\). The untrimmed argument uses only Cauchy across groups, hence is unchanged. There are at most \(p|A-A|\) groups. The raw frequency on a fixed \(h\ne0\) is a genuine quadratic in the bottom root, so an exact score atom in such a group has weight at most \(2/n^2\). The first diagonal loss is accordingly at most \(2pB/n^2\). Take an interval of positive integer moduli \(p\asymp_\lambda n^2/B\), with suitably small fixed scale coefficient, to get the same constant lower on the actual \(E\). If this scale is too small to furnish a nonempty interval of order \(n^2/B\), then \(B\gg_\lambda n^2\); the original weighted cubic fourth moment bound already gives (8).

The first output of two actual pair records with identical gap \(h\) is \(t=h(Q_h(x)-Q_h(y))\ne0\), with
\(Q_h(x)-Q_h(y)=(x-y)(3a(x+y)+3ah+2b)\) for \(P(X)=aX^3+bX^2+cX+d\). Thus \(h\) and \(x-y\) are selected from divisor-size menus at fixed \(t\), and the last factor then fixes \(x+y\). Uniformly, \(t\) has \(M^\epsilon\) global actual lifts, including all possible first moduli and ordinary gaps (one counts actual root records before marking moduli). Each record's first weight is at most \(1/n^2\), so every first frequency has weight \(O(M^\epsilon/n^2)\), without deleting any heavy levels.

For the \(|A+A|\) branch use the actual positive pair records of \((F/n)^2\), marked by their real ordinary sum \(s\). For a fixed \(s\), the exact score
\[
 P(x)+P(s-x)=as^3+bs^2+cs+2d-(3as+2b)x(s-x)
\]
is quadratic in \(x\) except at the one possible exceptional \(s\) with \(3as+2b=0\). Delete that entire row at a cost \(O(1/n)\). The same first diagonal bound holds. For two records from the same \(s\), their nonzero output \(t\) is \(-(3as+2b)(x-y)(s-x-y)\). Selecting factors from the divisors of \(t\) now fixes \(s,x,y\). This again gives the subpower weighted atom bound without any heavy deletion.

In either case take second integer moduli \(q\asymp_{\lambda} n^2/D_1\), where \(D_1\ll_{P,\epsilon} M^\epsilon\) bounds these subpower first lifts. Apply (1) to each first output to obtain a true second test bounded below on \(E\), with spectrum \((p\mathbb Z\cap q\mathbb Z)\setminus\{0\}\) and \(\ell^1\) base weight at most one. Primality and coprimality are unnecessary here. Every nonzero frequency is shared by at most \(\tau(|\nu|)^2\ll M^\epsilon\) integer modulus pairs, since each modulus must divide that integer separately. There are \(\gg_\lambda(n^2/B)(n^2/D_1)\) tests. Parseval for their average, as in §2, proves (8) after redistributing the arbitrary subpower factors. This also explains why moduli equal to one need no special spectral premise. The regime \(B\simeq n^2\), possible already for genuine ordinary Sidon roots at critical height, returns only the original \(n^{-2}\) measure scale.
