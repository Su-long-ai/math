# A real additive spectral gap, on the actual ordinary native bank, from full four-root matching

Let \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(T=\int |F|^8\), \(E_2=\int|F|^4\), and
\[
 H(d)=\int |F(\theta)|^4|F(\theta+d)|^4\,d\theta .
\]
This is the **original nonnegative real four–four correlation**, with \(H(0)=T\); it is not a multiplicative character, a new auxiliary spectrum, or a pruned finite-field model. In the sparse fixed-cubic problem \(E_2\ll M^{o(1)}n^2\). Assume \(M\le n^C,\ T\ge n^{5+\delta}\). In any fixed power-width prime window \(n^a\le p\le n^b,\ 0<a<b<1+\delta\), the following hold:

* Simultaneously for the best nonzero frequency at each prime, the total reciprocal weight of \(p\) admitting \(H(j/p)\ge (1-\epsilon)T\) is \(O_{a,C}(\sqrt{\epsilon}+n^{-a})\) (with the harmless diagonal term specified below). Given any fixed tolerated relative exceptional fraction, \(H(j/p)\le(1-\kappa)T\) for every \(j\ne0\bmod p\) outside that fraction, with a fixed \(\kappa>0\). Equivalently the squared \(L^2\) translation distance of the original envelope \(|F|^4\) is at least \(2\kappa T\) there.
* For good \(p\), uniformly over **all real offsets** \(s\), the total \(H\)-mass over the entire shifted grid \(\sum_{j\bmod p} H(s+j/p)\) is at most \(K T\); here \(K\) depends on the tolerated relative fraction and exponent window, not on the location of \(s\). No coset can have two \(H\)-values within a sufficiently small fixed fraction of \(T\). A single dyadic interval instead costs a logarithm in \(K\).
* On the [one-match proper transverse original ledger](original-generic-native-single-match-transverse-secants.md) the full word measure also has an additive phase gap: after a small choice of exceptional reciprocal prime fraction, for each selected \(p\) and **any level-dependent** small residue menus, a constant portion of the same physical crossing pairs avoids those menus. In particular on a common set of positive weight, in each of the four physical binary pairs at least one actual raw score is outside its prescribed short additive arc (fixed separately for each slot and level; arbitrary nonzero multiplier per binary pair). The primes here are in the covered transversal window, and \(p\nmid c\). This statement is global over the threatening levels at *one and the same* \(p\); no union over exceptions particular to each level is assumed.

## 1. Exact shift, lag law and bank count

In a balanced recut write the true four-root vertex score as \(c=\beta-\gamma\), where \(\beta,\gamma\) are ordinary binary sums of the original \(f\)-scores on the two roles. Let \(m_{c,t}(q)\) count genuine vertices with this *integer* \(c\) and \(\beta\equiv t\bmod q\), and
\[
 N_q(h)=\sum_{c,t}m_{c,t}(q)m_{c,t+h}(q),\qquad W_q=N_q(0).
\]
These are complete unmasked counts, allowing all proper and improper pairs at this step. Expanding the original integral gives exactly
\[
  H(j/q)=\sum_{h\bmod q}N_q(h)e(jh/q),\quad
  \sum_h N_q(h)=T,\quad 0\le N_q(h)\le W_q.
\]
The last bound is shift Cauchy on the true level bins. Changing the sign convention for \(h\) changes nothing. More generally \(H(s)\) is the Fourier transform of the nonnegative **integer** lag measure \(\nu(k)\), \(k=\beta(Y)-\beta(X)\), and \(\nu(0)=E_2^2\): the two exact binary sums at each vertex are fixed and may be counted independently. This includes all zero binary scores; no pointwise uniform representation bound at the central value has been used.

For any bank \(\mathcal D\) of moduli such that each nonzero physical lag has at most \(D\) divisors in that bank,
\[
     \sum_{q\in\mathcal D} W_q\le D T+|\mathcal D|E_2^2 .
\]
For ordinary primes in the displayed window \(D=O_{a,C}(1)\), and the second term is \(o(T)\). The same works for products of a **fixed number** of primes from disjoint fixed positive-power windows, if their maximum product is \(\le n^{1+\delta-\eta}\) for some fixed \(\eta>0\): each nonzero lag of polynomial height has only boundedly many such products as divisors. Their total reciprocal mass tends to the product of the positive window logarithms. This inclusion is about physical *primitive* \(j/q\), not a new upper on arbitrary \(p^3\) at superlinear \(p\) or the much deeper semiprime regime.

## 2. Tail of the *maximum over all nonprincipal rotations*, all cosets

Regard \(N_q/T\) as a probability distribution with each atom \(\le W_q/T\); a unit \(j\bmod q\) permutes its residues. If a nonprincipal unit gives \(H(j/q)/T=1-\Delta\), then at least a fixed fraction of the distribution is in an additive arc of width \(O(\sqrt\Delta)\), by \(1-\cos(2\pi x)\gg\|x\|^2\). The arc contains \(O(1+q\sqrt\Delta)\) points. Consequently for arbitrary chosen unit winners,
\[
 \sum_{q\in\mathcal D}\frac{1}{q(\sqrt{1-H(j_q/q)/T}+1/q)}
 \ll D+|\mathcal D|E_2^2/T .
\]
For the prime window this implies precisely the harmonic upper in the opening by restricting to \(\Delta\le\epsilon\). One may instead choose \(K\) large and discard those \(q\) with \(q W_q>KT\). The discarded reciprocal mass is \(\le(D+|\mathcal D|E_2^2/T)/K\); each remaining unit rotation has \(\Delta\gg K^{-2}\) for large \(n\). On just one dyadic interval relative exceptions require \(K\) of order \(\log n\) times the inverse tolerated fraction. This is *not* a pointwise constant gap at every dyadic prime.

For every real \(s\), orthogonality and the positivity of \(\nu\) give \(\sum_{j\bmod q}H(s+j/q)=q\sum_{q\mid k}\nu(k)e(sk)\le qW_q\), and \(H\ge0\). If two values \(H(s+j_i/p)\) were both within \(\varepsilon T\) of \(T\), the triangle inequality in \(L^2\) on translates of \(|F|^4\) would give \(H((j_1-j_2)/p)\ge(1-4\varepsilon)T\). This all-offset one-winner corollary for primes should not be extended to nonunit differences at arbitrary composite \(q\).

## 3. A global additive separation on the actual proper crossing octets themselves

Use primes in the transversal range \(1-\delta+\eta\le a<b\le1+\delta-\eta\), \(a>0\). Let \(u_c\) be the full vertex count at \(c\), \(\sum u_c^2=T\). Start with the unary true-vertex deletions used to establish [proper, nonpole, nontangent single matches](original-generic-native-single-match-transverse-secants.md) and [exit of the binary cell](https://github.com/Su-long-ai/math/blob/da3cd27301a95c9c72f04d5e664e568dabf11dba/notes/support-original-native-third-leaves-matched-binary-cell.md). One need not change the role alphabets: exact within-vertex degree-bounded aliases are covered by the \(O(n^3)\) polynomial zero count, hence \(Ln^5\) in paired mass. For typical primes the surviving row counts \(v_c\) satisfy \(\sum_c u_c v_c=(1-o(1))T\): exact unary deletions cost \(Ln^5\); for each original octet the chance of any other unary failure on a bank prime is power-small by divisors and cap Markov. Keep the same prime simultaneously with \(W_p\le KT/p\). Exceptional prime fractions are summed over dyads by reciprocal mass.

After \(c,p\) are known choose *arbitrary* label menus \(S_c\subset\mathbb F_p\) of size \(\le \rho p\). Write \(b_c\) for surviving vertices whose label lies in their menu. Then
\[
 \sum_c u_cb_c\le \sqrt{\rho p}\sum_c u_c\sqrt{\sum_t m_{c,t}^2}
          \le \sqrt{\rho p\,T W_p}\le\sqrt{\rho K}\,T .
\]
Hence Jensen away from the menus, then Cauchy over levels, gives at least \((1-o(1)-\sqrt{\rho K})^2T/p\) matching pairs. The same already proved absolute geometry and improper losses are \(o(T/p)\) at these chosen primes: for geometry use \(L B_{\rm lift} n^2\sqrt{W_p}\) and the power slack; improper nonzero lags charge their \(Ln^5\) count on only boundedly many bank primes each, and exact ties \(Ln^4\) are negligible. With \(\rho=c_0/K\) for a small absolute \(c_0\), the resulting full physical crossing ledger therefore puts at least \(c_1/K\) of its own probability outside **every** such adaptive family of menus. In particular for arbitrary nonzero \(a_c\bmod p\) and phase centers on each level, \(e(a_c\beta/p)\) has full-ledger gap \(\gg K^{-3}\) by using a short arc and testing the real part in the direction of the overall mean.

At both shores, each true binary value is \(\beta\) or \(\beta-c\) (or the opposite using signed coordinates). For each of the four binary pairs pick any nonzero multiplier (allowed to depend on the true \(c,p\)) and two arbitrary short arcs for the individual root scores under that multiplier. If both constituent scores land in their assigned arcs, \(\beta\) belongs to a translated/dilated sum or difference arc. The union of the four such label menus has \(\le\rho p\) points if the initial arcs are chosen with a sufficiently small constant times \(\rho\) width. Thus on a single \(c_1/K\) part of the complete crossing ledger **each** pair has a physically deviant raw slot, not four unrelated marginals. Centers depending on the entire opposite vertex, or independent multipliers on the two slots of the same pair, are not included.

## 4. Actual high-angle pairs for a ratio-extremal alphabet

If \(A\) is ratio-extremal among its own subalphabets for \(T(B)/|B|^s\) with \(s\ge5\), a true shift between two near-unit values of \(F_A\) can be priced as well. If \(|F_A(\theta)|,|F_A(\theta+j/q)|\ge(1-\varepsilon)n\), the two raw phase variables concentrate about their respective means with mean squared distance \(O(\varepsilon)\); their ratio does too. Retain a single raw-score arc of \(j f(x)/q\) of length \(C_0\sqrt\varepsilon\) after removing a small fixed fraction \(e\) of the original letters. For the remainder \(K'\), Minkowski and ratio extremality give \(T(K')^{1/8}\ge T^{1/8}(1-e^{s/8})\), a fixed positive fraction. All first binary scores on \(K'\) lie in an arc of at most \(O(1+q\sqrt\varepsilon)\) labels since \(j\) is a unit. Jensen thus forces \(W_q\gg T/(1+q\sqrt\varepsilon)\). The same harmonic near-collision tail follows for the *existence* of any \(\theta,j\) at a given denominator. Without ratio extremality the \(H\)-theorem in §2 is still unconditional. Related [ratio-extremal real-to-correlation estimates and the different large-modulus RMS receiver](original-robust-modular-progression-four-root-receiver.md) do not turn a deep \(p^3\) fraction into an ordinary \(1/p\) fraction.

The missing implication is substantive: existing true correlations at a native shift can be only \(T/n^{o(1)}\), not \(H=(1-o(1))T\), and the known shifts may be at much deeper denominators or on the double-mark \(p\mid c,k\) subpopulation. Neither a positive correlation nor a single high value on an offset coset contradicts the bounds here.