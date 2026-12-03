# A one-book many-center quantifier obstruction for the joint score-label BSG

Status: proved formal obstruction and conditional allocation on the same fixed book; not a cubic-root counterexample or a scalar eighth-moment bound.

## 1. Quantifiers at the actual input

The fixed-book refinement in main [064beae4](https://github.com/Su-long-ai/math/commit/064beae4) takes one distinguished ordered pair of center pairs \((e_0,f)\), on **one** role port, with \(K^{1-o(1)}\) critical \(G_q\)-shifts and one near-full exact integer translation fibre for each of \(K^{1-o(1)}\) of those shifts. This supplies a joint-BSG set for each of those two maps, not for many partners of \(e_0\). The compatible two-center heavy derivative in [911d8732](https://github.com/Su-long-ai/math/commit/911d8732) uses an actual translation and has its own quantifiers. CP90 [3b26093e](https://github.com/Su-long-ai/math/commit/3b26093e), [3a8d250c](https://github.com/Su-long-ai/math/commit/3a8d250c) constrains two-port rank drop, and C04 [f17d7665](https://github.com/Su-long-ai/math/commit/f17d7665) rules out resonant translations on the synchronized strip, not a lower on the number of flat partners. The polarized port variables are chosen independently, as emphasized in [b120ef96](https://github.com/Su-long-ai/math/commit/b120ef96).

Write \(x_e\) for the positive word histogram in one fixed shift bank, and \(T_{ef}=\langle x_e,x_f\rangle\). Suppose the bank has at most \(K^{1+o(1)}\) center pairs, \(T_{ef}\le K^{3+o(1)}\), and \(\sum_{e,f}T_{ef}\ge K^{5-o(1)}\). Then \(K^{2-o(1)}\) ordered pairs have \(T_{ef}\ge K^{3-o(1)}\). This is a same-bank statement; discarding the diagonal is harmless at these exponents. If the two role ports give nonnegative cross-shift counts \(b(a),c(a^{-1})\), each at most \(K^{1+o(1)}\) and with individual total at most \(K^{2+o(1)}\), the same threshold argument shows that a near-maximal pair has \(K^{1-o(1)}\) shifts where *both* banks have \(K^{1-o(1)}\) edges. Neither assertion partitions those edges into exact translations.

There is a valid conditional allocation: if the subtotal \(\sum_{e,f} T_{ef}\) **over CP-concentrated pairs** already exceeds \(K^{5-o(1)}\) in that bank, then at least one \(e_0\) has \(K^{1-o(1)}\) concentrated \(f\) in that same book and bank. If only a sum across at most \(K^{1+o(1)}\) banks is used, a flat subtotal \(K^{6-o(1)}\) suffices by the same argument after choosing a bank. An unconditional total of that size merely leaves the complementary broad subtotal as an alternative.

## 2. A correlated exact-score obstruction in one book

Let \(K>7\) be prime. Choose primes \(p\ne q\) with \(q>4K\), \(K\mid q-1\), and let \(g\in\mathbf F_q^\times\) have order \(K\). Denote the order-\(K\) subgroup of \(G_q\) with zero additive coordinate by \(H\). The same synchronized book has \(K\) center indices \(r=0,\ldots,K-1\), absolute center scores \(pr\), and two disjoint role sets of \(K\) outer leaves each. The left score and right score are respectively \(ps\) and \(p(K+s)\), for \(s=0,\ldots,K-1\). All \(2K\) outer scores are distinct both exactly and modulo \(q\). Add a common exact offset if desired; the two copies stand for disjoint abstract records, not a diagonal constraint.

Set \(A_r=r\bmod K\) except \(A_1=0\), \(A_4=3\). The vertex potentials are
\[
\phi_r(s)=g^{A_rs^2+rs}\in H .
\]
An oriented center pair \(e=(r,r+d)\) uses on its left role \(\ell_e(s)=\phi_{r+d}(s)/\phi_r(s)\), and on its right role the inverse relative potential \(\rho_e(u)=\phi_r(u)/\phi_{r+d}(u)\). Thus all relative maps are quotients of common vertex potentials, and right and left records \(u,s\) are independently selected from their separate roles. The native shift is \(pd\bmod q\), so equal native shifts are exactly the sets \(E_d\) of center pairs with a fixed integer \(d\). Here \(|E_d|=K-|d|\); exact integer lifts are retained throughout.

The relative exponent is \(B_e(s)=\alpha_e s^2+ds\), where \(\alpha_e=A_{r+d}-A_r\). Since \(d\not\equiv0\bmod K\), each map has fibres of size at most 2. If \(\mu_e\) counts \(B_e(s)\) in \(\mathbf Z/K\), the word histogram is \(x_e=\mu_e*\widetilde\mu_e\). It has mass \(K^2\), support at most \(K\), and point masses at most \(2K\). Therefore
\[
|E_d|^2K^3
\le \Big\|\sum_{e\in E_d}x_e\Big\|_2^2
\le 2|E_d|^2K^3 .
\]
For \(|d|\le K/4\), \(d\ne0\), this is \(\asymp K^5\) in the same bank, and the total is \(\asymp K^6\). More strongly, every pair \(e,f\) in that bank has \(T_{ef}\ge K^3\): the left cross-shift histogram has mass \(K^2\) on at most \(K\) shifts and the right one is its reversal. Its atoms have size at most \(2K\), so there are \(\gg K\) critical shifts for every pair.

There are exactly four linear oriented maps: \((0,1),(3,4)\) and their reverses. The two linear maps in either relevant bank are identical, \(B_e(s)=\pm s\). Each shift is carried by one exact integer translation of multiplicity at least \(K/2\), since a residue difference of two integers in \([0,K)\) has at most two signed representatives. Thus in the book a CP-style fully concentrated pair really does coexist with maximal pressure.

Every other partner pair has at least one quadratic map. Fix a physical score translation \(U=pt\), so that \(s'=s+t\), with \(|t|<K\). On this translation the relative shift equation modulo \(K\) is
\[
B_e(s)-B_f(s+t)=a.
\]
It has at most two solutions unless its left side is constant in \(s\). For a quadratic map this exception requires equal nonzero quadratic coefficients and a single \(t\bmod K\) (in this same-bank example both linear coefficients already equal \(d\), so necessarily \(t=0\)). It can affect at most one group shift \(a\), even if the class admits two signed lifts. Thus only the two equal-linear pairs provide near-full exact translations for many critical shifts. Fixing one of their centers gives only one concentrated distinct partner. One can take a protected interval in a fixed bank (e.g. \(d=1\)); the construction does not change its book while varying partners.

In fact the obstruction persists under arbitrary subsetting of the quadratic maps. For \(\alpha_e\ne0\), the difference of joint codes \((ps,g^{B_e(s)})\) reveals the exact integer \(t\). If \(s\ne s'\), then \(0<|t|<K\), and the label exponent difference is affine in \(s\) with slope \(\pm2\alpha_e t\ne0\bmod K\). Thus every ordered off-diagonal pair is recovered from its joint difference, and every subset \(X\) has
\[
|\Xi_e(X)^{-1}\Xi_e(X)|=|X|(|X|-1)+1.
\]
No quadratic map has a \(K^{1-o(1)}\) joint-BSG subset, despite the scalar score progression being of additive doubling at most 2. This rules out even a hypothetical conclusion of many near-full separately jointly-structured maps, not just finding many partners using a particular inverse.

The primes/labels, exact integer score axis, role separation and common quotient law here form an abstract book. No claim is made that the potentials come from the genuine cubic rational functions, that the exact scores arise from cubic roots with prescribed prime provenance, or that the model satisfies any of the later cubic carrier exclusions. It only specifies what word pressure, score injectivity, quotient consistency and existence of one concentrated pair do not imply. This distinction is necessary: applying a same-record left/right product to a true polarized walk is independently invalid.

Regression: [joint_bsg_many_center_pressure_obstruction.py](../experiments/joint_bsg_many_center_pressure_obstruction.py) checks the exact score lifts, the two separately chosen port indices, per-bank histogram inequalities, the exceptional translations and the joint Sidon property for six finite instances, including the full-group variant below.

## 2.1. The same obstruction without a small subgroup or a curve-supported label projection

Now take any prime \(q>8K\), let \(g\) be a primitive root modulo \(q\), and form the injective helix on \([-2K,2K]\)
\[
T(m)=(m\bmod q,g^m)\in G_q.
\]
The element \(T(1)\) generates the **full** group. In the preceding construction use the vertex potentials \(T(m_r(s))\), where \(m_r(s)\in[0,K)\) is the least integer lift of \(A_rs^2+rs\bmod K\). Let \(B_e(s)=m_{r+d}(s)-m_r(s)\); the left label is \(T(B_e(s))\) and the right label is its inverse applied to the independently selected right leaf. In particular the linear map \(e=(0,1)\) actually sees \(T(0),T(1)\); the whole model is not carried in a common proper subgroup. A coset of any subgroup of index \(I\) meets a length \(O(K)\) helix in at most \(O(1+K/I)\) points, since the preimage of that coset in the integer \(m\) is one residue class modulo \(I\).

Each word and group shift now lies on a segment of length \(<4K\) rather than in a subgroup of size \(K\). Word mass and fibre bounds are unchanged, so the same per-bank pressure and per-pair critical-shift estimates hold up to absolute constants. Reduction of the exact exponent modulo \(K\) recovers the previous equations. A concentrated linear pair, at every shift residue modulo \(K\), keeps at least \(K/2\) pairs on one exact \(U\); there are at most five exact helical shifts lifting that residue, so one shift keeps at least \(K/10\) pairs there. For a quadratic partner pair at most five helical shifts can ever have multiplicity \(>2\) on a fixed exact translation, and the joint Sidon proof is unchanged.

Moreover a degree-\(D\) modular plane curve captures only \(O(D\sqrt K+D^2)\) distinct labels from any of the individual maps, provided \(D<q\). Work on \(\mathbf A^1\times\mathbf G_m\) and write the labels as a subset of \(T([-K+1,K-1])\). For each integer \(d\) with \(|d|<2K\), compare the curve and its translate by \(T(d)\) (the affine linear change \((z,v)\mapsto(z+d,g^d v)\)). For a fixed ordered pair of irreducible components, at most one such \(d\) can match them. Indeed two matches would make a component invariant under a nonzero \(T(d_1-d_2)\) with \(|d_1-d_2|<4K\). Its \((q-1)\)-st power would then be a nonzero pure additive shift \(z\mapsto z-\!(d_1-d_2)\). The irreducible defining polynomial would be independent of \(z\): compare its top \(z\) coefficient to see that the pure additive shift fixes it up to scalar 1; if it has \(0<z\)-degree \(<q\), the next coefficient changes by a nonzero amount. Such a component in the open group is horizontal \(v=\mathrm{const}\ne0\), and invariance under \(T(d_1-d_2)\) is impossible because \(g^{d_1-d_2}\ne1\).

Thus at most \(D^2\) shifts can share a component; at all other shifts the intersection has at most \(D^2\) points by Bézout. If \(L\) distinct helix points lie on the curve, count their \(L^2\) ordered pairs by the \(<4K\) differences. This gives \(L^2\le O(D^2K)+D^2L\), the stated bound. Fibre size at most two transfers it to the actual number of abstract leaf states. This is only nonconcentration on a bounded-degree curve in the *two label coordinates*, not a prohibition on a bounded-degree relation involving the exact score coordinate: for one linear map the additive coordinate is itself proportional to the score. In particular neither trivially proper-group concentration nor curve concentration of the label projection is needed to obtain the one-book obstruction.

## 3. If arithmetic supplies many individually structured centers

There is a useful simultaneous-subset lemma that does not require taking the intersection of several predetermined sets. Suppose one fixed book has \(O(K^{1+o(1)})\) leaves with injective \(S\), and \(F\ge K^c\) distinct maps each have an actual subset \(Y_f\) of size \(K^{1-o(1)}\) with at most \(K^{1+o(1)}\) joint differences \((S,\ell_f)\). For each fixed \(m\), the \(m\)-th falling-factorial moment of leaf memberships (or Jensen after discarding memberships below half their mean) selects distinct \(f_1,\ldots,f_m\) whose genuine intersection \(Y\) still has size \(K^{1-o(1)}\). Indeed the mean membership is at least \(F K^{-o(1)}\) and tends to infinity as a power; divided by \((F)_m\), the lower count is \(K^{1-o(1)}\).

For a map \(f_i\) let \(b_i(U)\) count distinct label differences at exact score difference \(U\) on \(Y\). The sum of \(b_i(U)\) is \(K^{1+o(1)}\). Choose a subpower threshold \(D\) that dominates all the finitely many recorded subpower losses (including the loss in \(|Y|/K\)); equivalently start with any fixed positive exponent and take the input losses sufficiently small. There are at most \(K^{1+o(1)}/D\) bad \(U\) per map with \(b_i(U)>D\). Score injectivity bounds their deleted ordered pairs by \(O(m K^{2+o(1)}/D)=o(|Y|^2)\). On the remaining dense graph the multi-map restricted difference set in \(\mathbf Z\times G_q^m\) has at most \(K^{1+o(1)}D^m=K^{1+o(1)}\) elements. Graph BSG followed by Ruzsa's triangle inequality gives a single \(K^{1-o(1)}\) genuine subset with simultaneous joint small doubling for the \(m\) selected maps.

The unresolved input for this argument is genuinely arithmetic: either show that the concentrated subtotal has the needed aggregate mass, or exclude the broad pairs by an estimate on the actual cubic labels with the original exact-score and two independent role incidences. The abstract maximum-pressure example shows why neither word-energy convexity nor one successful CP-BSG extraction is sufficient.
