# A true old-prime packet has essentially minimal product energy

This is a **finite native-prime** theorem for the same physical rows and their original four recuts, not an application of the previous [rational support-class bound](support-packet-bounded-word-energy.md). Fixed actual reference rows can separate all bounded products of target packet codes up to independent permutations of the two original diagonal score slots. It gives an upper for independent coordinate Mellin modes and an exact BSG threshold on this real packet. It does not say those modes are independently sourced in the original single-mode scalar problem.

## 1. Hypotheses and true polynomial thinness

Use a genuine strict positive bin \(B\) of actual records \(E=(x,y,u,v)\), of size \(b\gg_{K}Ln\) with power of slack, one exact \(t=f(x)-f(y)-f(u)+f(v)\ne0\), and the original marked prime \(p\mid t\), with \(L=M^{o(1)}\). Use the original global native score isolation (bounded cubic-root multiplicity would suffice), one fixed live \(q,\Lambda\)-bin if required, and the original comparable true row weights. The [four old recuts and their chart ledger](original-four-native-recuts-and-denominator.md) ensure that a fixed actual row has at most \(Ln\) dead partners from the original roster, whether as source or target. This statement does not allow an extra sparse pair mask without its own same-bin degree bound. Ordinary anchors and mutually disjoint actual reference roots can be required at the same \(O_K(Ln)\) exclusion.

Write \(A(E)=f(x)\bmod p\), \(B(E)=f(v)\bmod p\) for the two actual positive diagonal scores; write \((X(F),Y(F))\) for the same two roles on the target side. A pair of residues \((A,B)\) is lifted to at most \(L\) actual rows: its two real roots are known at bounded multiplicity by native score isolation, and then the other two have the known nonzero **exact** score sum \(f(x)+f(v)-t\), with divisor-many binary complements. Here \(t\) is never replaced by its residue.

Any nonzero \(P(A,B)\in\mathbb F_p[A,B]\) of bidegree at most \((2K,2K)\), \(K\) fixed, vanishes on at most \(O_K(Ln)\) actual rows. To see this, for each of the \(n\) possible true first roots \(x\), either \(P(f(x),B)\) is nonzero (at most \(2K\) values of \(B\), bounded actual root multiplicity), or \(f(x)\) is a root of a fixed nonzero coefficient of \(P\) as polynomial in \(B\). There are at most \(2K\) such first scores, hence bounded many actual first roots and at most \(n\) second roots per exceptional first root. Apply the exact complementary divisor budget in either case.

## 2. A single physical evaluation packet for every \(k\le K\)

Fix any valid actual base pair \(E_0,F_0\) with all four views live. Choose actual reference rows \(E_1,\ldots,E_m\) in \(B\), all compatible with \(F_0\), and such that evaluation at their score-parts \((A(E_\ell),B(E_\ell))\) is injective on the vector space of bidegree \(\le(2K,2K)\). This is possible deterministically with \(m\le(2K+1)^2\): whenever the evaluation kernel is nonzero, choose a member \(P\ne0\) of the kernel and an actual reference where \(P\ne0\), avoiding the \(O_K(Ln)\) forbidden rows for chart and prior reference-root privacy. The previous thinness and power slack allow the choice and the kernel dimension decreases. Thus there is one packet, not a separately chosen reference to distinguish each prospective collision.

Now retain those targets \(F\) in the same roster live against **all** \(E_0,\ldots,E_m\). This loses \(O_K(Ln)\) rows and the corresponding comparable row weight, not one factor of \(p\) per reference. For each \(\ell\), compute the literal rational old rectangle word \(Z_\ell(F)\) from the four original complete \(B_4\) edge factors. Reduce at the same old \(p\) and form the vector
\[
 \mathcal Z(F)=(Z_\ell(F)\bmod p)_{\ell=1}^m,\qquad
 Z_\ell(F)=C_\ell\left[
   \frac{X(F)-a_\ell}{Y(F)-b_\ell}
   \frac{Y(F)-b_0}{X(F)-a_0}\right]^2\pmod p,
\]
where \((a_\ell,b_\ell)=(A(E_\ell),B(E_\ell))\), and \(C_\ell\in(\mathbb F_p^\times)^2\) comes from the indicated actual \(F_0\). This identity uses the exact four-recut formula and its actual rectangle cancellation. All displayed denominators and numerators are native units by the same live chart. It is not a redefinition of any single literal word.

Let two ordered \(k\)-tuples of actual targets \(F_i,F_i'\) satisfy \(\prod_i\mathcal Z(F_i)=\prod_i\mathcal Z(F_i')\), \(1\le k\le K\). Write
\[
 P(A)=\prod_i(A-X(F_i)),\quad Q(B)=\prod_i(B-Y(F_i)),
\]
and likewise \(P',Q'\) for the second tuple. Each anchor evaluates to zero the *same* polynomial
\[
 [Q(b_0)P'(a_0)]^2 P(A)^2Q'(B)^2
 -
 [Q'(b_0)P(a_0)]^2 P'(A)^2Q(B)^2.
\]
All scalar prefactors are units. This is in the already separated bidegree space. The polynomial identity following from the packet forces \((P/P')^2\) and \((Q/Q')^2\) to be constant separately, since the variables \(A,B\) are independent. Monicity then gives \(P=P'\), \(Q=Q'\) (or compare divisors of these monic univariate polynomials). There is no need to select a square-root sign for any measured coordinate. Conversely separate equality of these two multisets gives product equality in the full packet.

Thus, given either one of the two colliding ordered \(k\)-tuples, there are at most \((k!)^2 L^k=L\) choices for the other: permute the true two diagonal score multisets independently and read each actual row by the original exact complementary factorization. In particular \(E_k(\mathcal Z)\ll_K L b^k\), the essentially minimal energy. This uniform bound does not assume distinct ordered targets, and possible actual cross-pair recombinations are charged, not replaced with identical raw rows.

## 3. What weighted inverse or Mellin lower would now suffice

The same bound holds with the prescribed comparable row weights, up to their common factor \(w^{2k}\). Equivalently on the original normalized row measure \(\mu\) on the near-full surviving stock,
\[
 \mathbb E_{\chi_1,\ldots,\chi_m}
   \left|\sum_F\mu(F)\prod_{\ell=1}^{m}\chi_\ell(Z_\ell(F))\right|^{2k}
       \ll_K L b^{-k}.
\]
The average is the product Haar of the \(m\) native Mellin dual groups at the **same \(p\)**; averaging all characters of \(\mathbb F_p^\times\) independently restricts uniformly to its subgroup of squares. Even arbitrary bounded predetermined complex decorations of the same physical weights satisfy this upper, by expanding orthogonality and absolute values. In particular a lower of size \(\alpha\) on a Haar fraction \(\theta\) of the **actual** coordinate tuples would contradict this if \(\theta\alpha^{2k}\gg Lb^{-k}\) with a power of slack.

A genuine relation of ordered pairs in the same roster of weighted density \(\rho\), whose products \(\mathcal Z(F)\mathcal Z(F')\) lie in one menu of size \(J\), forces
\[
                           J\gg \rho^2 b^2/L .
\]
The proof is direct Cauchy followed by the full \(k=2\) count. A first score coordinate, if actually carried, may be appended to the product labels; it cannot reduce the required size of such a joint menu. Thus a low-doubling/BSG subset on this very packet cannot be declared from a low difference set of the scalar score alone.

The independently averaged characters are genuinely characters on the old recut packet, but **not** the shared single old character of the scalar or CP20 expansion. For instance restricting the product Haar to the diagonal \(\chi_1=\cdots=\chi_m\) loses as much as the reciprocal of its relative measure, \(((p-1)/2)^{m-1}\) in the effective group. Equivalently the diagonal direction reads only one product \(\prod_\ell Z_\ell(F)\bmod p\); it has at most \((p-1)/2\) possible values and its uncentered energy is at least its uniform baseline regardless of the proved vector isolation. A separately reconstructed character per reference or a new frequency average is not yet justified by the original lower. No scalar closure follows.

## 4. Native and rational cross-checks

[Exact physical regression](../experiments/support-native-prime-packet-energy.js): \(43\) mutually signed-isolated actual four-root rows on one exact level \(t=9557=19\cdot503\); literal \(p=503\). The script finds \(25\) linearly independent actual references for bidegree \((4,4)\) using Gaussian elimination, with genuine base references and \(11\) actual live targets. Every measured word is formed from the original four full words and independently compared with the rational gauge identity before reducing. The \(121\) ordered pairs give \(66\) distinct products and exact energy \(231=2\cdot11^2-11\), the two-permutation baseline. This is a finite native test, not the reason for the asymptotic full weight or for any old-source coherence.

The actual finite construction complements [the rational packet private-prime receiver](original-four-recut-private-divisor-packet.md): our reference choice may enforce ordinary anchors and physical disjointness, so the rational packet can be defined on the same retained targets (and enough fixed references). But the rational independent prime signs and the native independent Mellin coordinates remain distinct averaging measures.
