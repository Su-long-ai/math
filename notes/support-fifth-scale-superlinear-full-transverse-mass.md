# Full transverse crossing on fifth-scale original superlinear matched mass

Take the dense ordinary pure-cube alphabet \(A=[1,H]\) and \(1<a<b<4/3\). There are \(\gg H^5\) actual proper original octets (and comparably many marks, with bounded multiplicity) for which one fixed genuine signed cut and choice of the pairing order has a prime \(H^a\le p\le H^b\) dividing its nonzero exact binary lag, with \(p\nmid c\), and its real third secant point reduces finitely, simply, and **leaves both binary-score cells** at that same prime. One can require \(p\equiv1\bmod3\). This exists at the true fifth-scale endpoint, also after pure dilation to critical height. Unlike the [isolated private clique](support-fifth-scale-genuine-private-prime-clique.md), it carries non-negligible original \(T_8\) weight. Unlike the [lag-only proof](support-fifth-scale-superlinear-native-match-mass.md), it retains the actual good reduction and both third-score exits. It allows a true mixed \(3+1\) cut, not just a \(2+2\) sign split within each four-root vertex; the original equality itself is always four positive vs four negative raw scores. There is **not yet** a uniform cubic-word component in these same superlinear matched ledgers.

Below \(L=H^{o(1)}\). Start with the lag-only fifth-scale proper stock, with total marks \(\gg H^5\) and each old octet named \(O(1)\) times. Under bounded genuine recuts or permutations that preserve a nonzero native lag, the total stock of all possible marks is still \(\ll H^5\), independently of the refinement. For either binary comparison its true discrepancy is \(k\) or \(-k\); the opposing raw four-term representation has \(\ell^2\) matching weight \(W(p)=\sum_{k\ne0,\ p\mid k}R_4(k)^2\), and \(\sum_p W(p)\ll H^5\). The same Fourier norm works for a mixed-sign binary projection, since the difference of two signed binaries has two terms of each sign.

## 1. Open the true level by a bounded actual recut

Write the initial positive binary values on the two sides as \(\beta_X,\beta_Y\), the remaining positive binary values as \(\gamma_X,\gamma_Y\) with signs chosen so that \(\beta_X-\gamma_X=\beta_Y-\gamma_Y\). Modulo \(p\), write \(t=\beta_X=\beta_Y,\ u=\gamma_X=\gamma_Y\). First discard any mark for which a positive binary value vanishes or two distinct raw roots inside one of these four binaries have equal cubes mod \(p\). Since \(p>2H\), either bad test for a positive pair reduces to \(p\mid x^2\pm xy+y^2\) (the other factor \(x\pm y\) is a nonzero unit). The count of such true binary pairs is \(O(LH^2/p)\) by the Eisenstein norm for each nonzero integer multiple of \(p\) below \(3H^2\). For a flagged pair, its opposite exact binary score, once \(k\) is read, has \(L\) true lifts; without \(k\), one score residue has \(O(H)\) binary lifts by one raw slot and a degree-three equation modulo \(p\). Thus the flagged first-block counts \(M_p(k)\) have \(\sum_k M_p(k)^2\ll LH^5/p^2\). Pairing with the real opposite discrepancy and summing over \(p\) costs at most
\[
        \bigl(\sum_p LH^5/p^2\bigr)^{1/2}
         \bigl(\sum_p W(p)\bigr)^{1/2}=o(H^5).
\]
In particular both old binary values are units and the cube residues inside every old binary pair are distinct.

If the old complementary signed value \(-u\) is already different from \(\pm t\), the level is open and no recut is needed. Otherwise let \(A_1,A_2\) be the raw cube residues of the remaining original positive pair, and \(B_1,B_2\) those of the remaining negative pair. Both sums are \(u=\pm t\). Recombine one remaining positive root and one remaining negative root into the first old vertex, and the other two with opposite signs in the second. This gives two genuine \(3+1\) vertices of the **same new exact integer score** by the original eight-root equality. Their old first binaries are unchanged, as is the exact native \(k\); their new other binary values agree modulo \(p\) and can be any of
\[
           A_1-B_1,\ A_1-B_2,\ A_2-B_1,\ A_2-B_2 .
\]
In the write-up \(A_1,B_1\) denote residues, not hidden raw roots. Set \(v=A_1-B_1,\ w=A_1+B_1-u\). The displayed set is \(\{v,w,-w,-v\}\). If both \(v,w\) are in \(\{0,\pm t\}\) and \(v=\pm w\), one of the old binary pairs has equal cube residues. If exactly one is zero and the other is \(\pm t\), then solving \(2A_1=u+v+w,\ 2B_1=u+w-v\) shows one raw cube residue is zero because \(u=\pm t\). Both cases are excluded. Thus a mixed actual cut has other score \(s\notin\{0,\pm t\}\); in particular \(c\equiv t+s\ne0\). This finite recut may be chosen after the real mark (one can pigeonhole a fixed signed chart at the end). It creates no new root, nor does it silently keep a \(2+2\) sign split when that was the closed chart.

## 2. Remove both binary poles and tangencies at negligible total cost

At every new marked cut both binary pairs lie on smooth affine \(E_t:f(x)+f(y)=t\), \(f=x^3\), and \(E_s\) at their corresponding cells. The two possible pairing orders arise by swapping the two target slots of each binary independently. It suffices to price the following failures for each pairing and each of the finitely many cut charts, so that neither binary has a pole or tangency in **any** tested orientation.

A binary secant pole has its direction at a Fermat infinity point. After scaling a coordinate by a cube root of unity it fixes the sum of the two affine coordinates, so the exact two residue endpoints with this same cubic score must be swapped up to those cube roots (the sum is nonzero since the score is a unit). Thus there are two cross cube aliases. Each such alias on true distinct signed raw roots amounts to a positive definite Eisenstein norm divisible by \(p>2H\), with \(O(LH^2/p)\) raw options exactly as in §1. The number of these residue-named binary comparisons is \(\ll LH^4/p^2\).

For tangency at the first endpoint \(S=(x,y)\), if the tangent residual is finite and different, it is
\[
        T=(x(-x^3-2y^3),\ y(2x^3+y^3))/(y^3-x^3).
\]
Indeed use direction \((y^2,-x^2)\) and its polar quadratic and leading cubic coefficients. The exceptional denominator corresponds to an already deleted pole or unit failure. On the chart \(S=(r,rz)\) this is \(r(\phi_1(z),\phi_2(z))\) with
\[
 \phi_1(z)=-(1+2z^3)/(z^3-1),\qquad
 \phi_2(z)=z(2+z^3)/(z^3-1).
\]
For any nonzero additive Fourier vector \(h\in\mathbb F_p^4\), the rational function \(h_1+h_2z+h_3\phi_1(z)+h_4\phi_2(z)\) is nonzero: the three simple poles over the algebraic closure have residues proportional to \(-h_3+h_4z\), forcing \(h_3=h_4=0\) if all vanish, then forcing \(h_1=h_2=0\). Its zero count is bounded. Complete summation in \(r\) therefore bounds every nonzero Fourier coefficient of the graph by \(O(p)\). Independent completion of the four signed interval indicators gives at most
\[
                         O(H^4/p^2+p(\log p)^4)
\]
true endpoint pairs (the first term is the zero Fourier mode). Tangency at the second endpoint is the same with the endpoints reversed. No Deligne estimate on an arbitrary surface is assumed here: the saving is the exact scaling orthogonality of this binary tangent graph.

For each such binary marked-failure family, the discrepancy counts \(M_p(k)\) obey \(\sum_k M_p(k)^2\) at most the square of the true total count. Sum over \(p\), and pair with the actual opposing \(\sum_p W(p)\ll H^5\). For tangent the square sum is
\[
 L\left(H^8\sum_{p\ge H^a}p^{-4}+\sum_{p\le H^b}p^2\right)
       \ll L(H^{8-3a}+H^{3b})=o(H^5).
\]
Binary pole has the same first term. Thus all these failures cost \(o(H^5)\), including after the bounded sign recuts. At this point each binary orientation has finite leading coefficient \(A\ne0\) and both endpoint derivatives \(B,C\ne0\).

## 3. Pay the whole poles by a genuine two-difference norm

Fix one complete first binary chord of four actual roots. Its exact nonzero \(k\) names \(O(1)\) bank primes. For the second real chord write the two true raw differences \(u,v\); both are nonzero, and both are units since \(p>4H\) eventually. A whole secant pole demands \(u^3+v^3=-A_1\pmod p\), with \(A_1\ne0\) the first chord's leading coefficient. The smooth affine binary cubic \(u^3+v^3=-A_1\) has at most
\[
                    O(H^2/p+\sqrt p(\log p)^2)
\]
points in the actual two difference windows. This is completion and the usual Weil curve sum: each nonconstant additive linear form has at least one simple pole on its smooth projective cubic (the three Fermat infinity points are distinct), so the Artin–Schreier sum has size \(O(\sqrt p)\) uniformly. A nonzero linear numerator can vanish in at most one of those directions. The estimate is \(O(H^{1-\epsilon})\) on any fixed \(1<a<b<4/3\).

With \(u,v\) fixed, the **exact** complementary nonzero discrepancy \(k_2\) gives
\[
    3(u X^2+v Y^2)=4k_2-(u^3+v^3),\quad
       X=\text{first-coordinate midpoint sum},\quad Y=\text{second}.
\]
A nonzero right side has \(L\) actual bounded solutions by the quadratic norm/divisor/unit argument. A zero right side forces \(u^3+v^3=4k_2\equiv0\bmod p\), contradicting the binary leading unit already kept. Thus all whole poles over all actual first blocks and their \(O(1)\) primes cost \(H^{5-\epsilon+o(1)}\). Delete the union over all tested pairings: hence in every remaining pairing all binary and whole leading coefficients are units. This is a saving **before** choosing a favorable orientation.

## 4. If every orientation fails, a bounded menu of signed-sum slopes pays it

For a binary chord in a fixed orientation write \(A\) for its leading cubic coefficient and \(B,C\) for the derivatives at its source and target along that direction. Its endpoints lie on the same binary level, hence \(A=B+C\), and its third affine parameter is \(\lambda=B/A\). Swapping the two target slots changes \(B,C\) by
\[
       \Delta B=3(a-b)(d-c) S,\quad
       \Delta C=-3(a-b)(d-c) T
\]
for signed source \((a,b)\), target \((c,d)\), \(S=a+b,\ T=c+d\). These differences are units: no two physical roots are equal in absolute value, and \(p>4H\). The two \(\lambda\)'s also differ. Indeed if they agreed, then \(\Delta B/\Delta A=S/(S-T)=\lambda\) when \(\Delta A\ne0\), so the third binary point would have coordinate sum \(S+\lambda(T-S)=0\), impossible at a nonzero binary score. If \(\Delta A=0\), the agreement would require \(\Delta B=0\), also impossible.

In the two-by-two orientation grid each of the three failures
\[
       B_1+B_2=0,\qquad C_1+C_2=0,\qquad
       \lambda_1=\lambda_2
\]
is a partial matching: each row and each column has at most one such cell of each type. The first two are the true whole tangencies. For the third, if the whole point is affine simple and the two binary chords are transverse, \(\lambda_1\ne\lambda_2\) implies the whole parameter, the \(A_1,A_2\) weighted average, is different from both. Hence both native binary scores change. The three bad types are pairwise disjoint after the whole pole deletion: any two would force \(A_1+A_2=0\), since all individual \(B,C\) are units.

Suppose all four cells fail. Write the known two orientations of the first chord as \((b_0,c_0),(b_1,c_1)\), and \(x=b_1/b_0,\ y=c_1/c_0,\ z=c_0/b_0\). In each column, the two bad labels distinguish two of \(B,C,L\) (where \(L\) denotes equal binary \(\lambda\)). Solving their two equations gives the pair of second coefficients divided respectively by \(-b_0,-c_0\):
\[
 \begin{array}{c|rrrrrr}
 \text{ordered row labels of column}&BC&CB&BL&LB&CL&LC\\
 (B_2/(-b_0),C_2/(-c_0))&(1,y)&(x,1)&(1,y/x)&(x,x)&(x/y,1)&(y,y).
 \end{array}
\]
Both row labels must differ between the two columns. Thus there are nine possible unordered column pairs; for each, \(\Delta B_2,\Delta C_2\) are determined nonzero residue constants, and the true signed pair-sum ratio of the second chord is
\[
             T_2/S_2=-\Delta C_2/\Delta B_2
                    =-z\,{\Delta(\mathrm{col}_2)\over\Delta(\mathrm{col}_1)}.
\]
Here \(\mathrm{col}_1,\mathrm{col}_2\) in the quotient mean the first and second coordinates of the displayed palette, each differenced between columns. Reversing their order does not change the ratio. Every one of these nine rational functions on the first binary match surface \(x_1^3+x_2^3=y_1^3+y_2^3\) is nonconstant. An exact short certificate is in [Actions run 48887922223/job 150346576423](https://github.com/Su-long-ai/math/actions/runs/48887922223/job/150346576423): evaluating at the taxicab pairs \((1,12;9,10)\) and \((2,16;9,15)\) gives the distinct lists
\[
\begin{split}
 &(-19/13,9/65,-1387/56,56/611,-152/9,5168/3055,
                  7592/4465,7592/4465,11096/6487),\\
 &(-4/3,1/6,-1572/19,19/870,-12,662/435,
                  3537/2320,3537/2320,524/343).
\end{split}
\]
The order is \(BC/CB,BC/LB,BC/CL,CB/BL,CB/LC,BL/LB,BL/LC,LB/CL,CL/LC\). These exact instances prove nonconstancy in characteristic zero and modulo every sufficiently large prime (omit their finitely many numerator and denominator primes). The first match surface is a smooth projective Fermat cubic surface, so each such nonconstant equality with a fixed scalar has affine homogeneous dimension at most two and bounded degree.

For a fixed first raw chord and native prime, each ratio \(\rho=T_2/S_2\) from the bounded menu imposes the lattice \(T_2\equiv\rho S_2\bmod p\). If its shortest nonzero vector has norm at most \(R=H^\xi<p\), some \(|r|,|s|\ll R\), \(r\ne0\), give \(\rho=s/r\pmod p\). For each such scalar the preceding dimension bound gives \(O(p^2)\) affine residue first chords. Since \(p>2H\), it is also an upper for true first raw chords. Summing primes in the full bank gives \(O(R^2H^{3b})\) candidate first chords with a short lattice. This can be combined with the original small reciprocal pruning: no exact lag is presumed until a genuine first chord is taken.

In a long lattice, the true secondary signed sums in \([-2H,2H]^2\) number
\[
            O(H^2/p+H/R+1)
\]
by the two-dimensional successive-minima bound for a lattice of determinant \(p\). For either short or long lattice there are trivially at most \(O(H)\) pairs (one true signed sum determines the other's residue, interval shorter than \(p\)). For each pair of sums the **exact** complementary lag gives a binary quadratic norm in the two true within-pair differences \(u,v\):
\[
                  3(T_2 v^2-S_2 u^2)=4k_2-(T_2^3-S_2^3).
\]
Use \(L\) lifts when the RHS is nonzero. In the zero-RHS case the nonzero exact \(k_2\) fixes \(T_2^3-S_2^3\ne0\) and costs \(L\) signed sum pairs by the binary divisor. On such a pair the menu fixes the nonzero \(\Delta B_2\), so \(u v\bmod p\) is fixed and nonzero, since \(S_2\) is a unit. The additional quadratic norm at zero then determines \(u^4\bmod p\), giving at most four residues and a bounded number of actual lifts (\(p>4H\)). This gives the same \(L\) bound for the whole homogeneous exception, rather than charging a full line of lifts.

The total short-lattice failure stock is therefore \(O(LH R^2 H^{3b})=o(H^5)\) for \(b<4/3\), taking \(\xi>0\) small. For the long lattice, use only \(H^4\) genuine first chords and their \(O(1)\) actual lag primes. The bound is \(O(LH^4(H^{2-a}+H/R+1))=o(H^5)\). Every surviving fifth-scale marked record has at least one orientation escaping all three failures; a bounded pigeonhole fixes a signed cut and pairing order if needed. The selected third point is the genuine rational secant on the whole old level, with unit leading coefficient and simple distinct ends at its assigned prime. Both changed binary scores follow from the actual parameters as above.

This result is already on original non-negligible \(T_8\)-weight at the same fixed superlinear bank, and no concentration hypothesis on individual levels was used. The still-unproved step is a **non-negligible multiplicative gap on complete unthinned ledgers at concrete \((c,p)\)** in this bank. The marginal true-lag \(L^2\) argument supplied the old edges, and the algebraic recut/orientation receiver retained their physical geometry. Neither enforces that the edges inside a typical exact level and prime residue have a density lower bound for each prescribed Kummer word.


## 5. Exact aggregation of one true cubic probe, without choosing a favorable word

For split primes in this **same superlinear bank**, let \(\chi_p\) be either choice of cubic character, extended by zero at a nonunit. The initial first signed binary value \(\beta\) (unchanged in the actual recuts above) satisfies an aggregate statement over the exact levels:
\[
  \sum_{H^a\le p\le H^b,\ p\equiv1(3)}
       \left|\sum_{\substack{\text{actual original pairs at }p\\
                              k\ne0,\ p\mid k}}
                \chi_p(\beta)\right|=o(H^5).
\]
Reversing the choice of \(\chi_p\) conjugates the inner sum, so no orientation choice is asserted. The same bound holds after routing each genuinely surviving marked octet to one allowed transverse cut as in §§1–4, using the unchanged first binary value and counting each original mark once. This proves cancellation in the full, physically routed stock **aggregated over \(c\) at each \(p\)**. It does not prove cancellation in all signed-cut subgroups separately, or the \(3^r\)-word statement at any concrete \((c,p)\).

For proof let \(r_H(t)\) count the positive binary scores, and put \(R^\chi_p(k)=\sum_t r_H(t)r_H(t+k)\chi_p(t)\), \(R_H(k)=\sum_t r_H(t)r_H(t+k)\). The inner sum before routing is \(\sum_{k\ne0,\ p\mid k} R^\chi_p(k)R_H(k)\). Use the fixed major-arc approximation of [true lag mass, §1](support-fifth-scale-superlinear-native-match-mass.md#1-approximate-the-correct-true-lag-coefficient-in-square-mean) to replace \(R_H(k)\) by \(H A_Q(k)J_Q(k/H^3)\). The aggregate absolute replacement error is \(H^5(o_Q(1)+o_{H;Q}(1))\), by Cauchy, \(|R^\chi_p(k)|\le R_H(k)\), and the bounded number of actual bank divisors of each nonzero \(k\). Thus this replacement respects the original exact lag, not a surrogate continuous equality.

For fixed \(Q\), partition the four first-block raw intervals into finitely many subintervals, and each raw variable into fixed congruences, to approximate the continuous weight \(J_Q((f(y_1)+f(y_2)-f(x_1)-f(x_2))/H^3)\) uniformly and to freeze the periodic factor \(A_Q\). The absolute aggregate approximation cost can be made as small a multiple of \(H^5\) as desired: \(\sum_{p,k:p\mid k,\ k\ne0}R_H(k)\ll H^4\), and the exterior coefficient is \(H\). The intervals and congruences stay fixed in number as \(H\to\infty\). In each resulting raw box one may add back \(k=0\) for modular completion and subtract it afterwards; its aggregate bound with the exterior \(H\) is \(L H^{3+b}=o(H^5)\).

It remains to count the twist on the Fermat match surface \(x_1^3+x_2^3=y_1^3+y_2^3\bmod p\) in the true box, weighted by \(\chi_p(x_1^3+x_2^3)\). The zero additive frequency is \(O(p^{5/2})\): the number \(s_p(t)\) of binary points at \(t\ne0\) is \(p+O(\sqrt p)\) on the smooth cubic, so \(\sum_t\chi_p(t)s_p(t)^2\) has cancellation in the \(p^2\) term (and \(t=0\) contributes zero). For any nonzero additive vector \(\xi\), scale every projective point by \(r\in\mathbb F_p^\times\). The cubic symbol is invariant under this scale and summing \(e(r\xi\cdot P/p)\) gives \(p1_{\xi\cdot P=0}-1\). Every plane section of this smooth cubic surface has \(O(p)\) points and the whole surface \(O(p^2)\), so the coefficient is \(O(p^2)\), even on singular sections. No generic character cancellation on those sections is needed. Fourier completion of the four true intervals (or fixed-step progression intervals, with step prime to \(p\)) now gives
\[
      O\bigl(H^4/p^{3/2}+p^2(\log p)^4\bigr)
\]
per raw box: the first term is the exact zero frequency and each incomplete indicator has Fourier \(\ell^1\) norm \(O(p\log p)\). After the exterior \(H\) and summation over the actual primes this is \(o(H^5)\) because \(b<4/3\). The successive fixed-box precision and fixed-\(Q\) limits finish the assertion. Routing does not change \(\beta\) or \(p\), and its excluded true marks have total \(o(H^5)\), preserving the aggregate bound. This mechanism only sees the exact lag with the levels **summed**; it cannot be used to assert cancellation in the per-level absolute values.


For the ordinary dense interval the superlinear weighted question cannot be reduced to the known deep-level theorem by merely searching for heavy exact levels. The signed level multiplicity \(m_c\) in any fixed chart with two positives and two negatives is \(R_H(c)\). The mixed \(3+1\) chart has the same bound by the corresponding product of four complete cubic sums; its Fourier approximant uses the same absolute minor estimate and a bounded fixed-\(Q\) major coefficient. In both cases the fixed-\(Q\) square approximation above has pointwise size \(\le C_QH\). Therefore, on \(m_c\ge H^{1+\epsilon}\), one has \(m_c^2\le 4|m_c-\widehat\Phi(c)|^2\) for fixed \(Q\) and large \(H\), giving \(\sum_{c:m_c\ge H^{1+\epsilon}}m_c^2=o(H^5)\) after the two limits. More generally for any tolerance, a large constant cap \(K H\) captures all but that tolerance of the original quadratic level mass. Since a true nonzero lag has \(O(1)\) bank factors, the same concentration holds for the prime-marked mass. Hence for \(p\ge H^a\) here with fixed \(a>1\), the non-negligible transverse ledger is at levels with \(m_c/p\to0\), not levels large enough for deep-owner Jensen. This is a real weighted limitation of that receiver, not an assertion of missing raw pairs (the superlinear off-diagonal count above supplies them).
