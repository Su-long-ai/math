# Off-diagonal divisibility with unequal true factors

18 December 2026 UTC. **Positive paid subregions of the cross-coprime word count, not an upper bound for the unrestricted fourth energy.** Here a large tested modulus need not divide the original sum or the real factor determinant. The actual factors on the two sum sides have different sizes.

Freeze \(y\le C(\log H)^{3/2}\), with fixed \(C\), and take four actual positive \(y\)-smooth roots in \([H/2,H]\). Use the [cross-coprime](polylog-friable-energy-cross-coprime-reduction.md) order
\[
 (n_1,n_2,n_3,n_4)=(x,y',x',y),\quad
 s=n_1+n_2=n_3+n_4,\quad h=n_1-n_4=n_3-n_2.
\]
The two prime supports are disjoint across \((n_1,n_3)\) and \((n_2,n_4)\). We do not require coprimality within either of these two shores. For fixed \(0<\alpha_i<1\), use true factors
\[
 n_i=a_i b_i,\qquad H^{\alpha_i}\le a_i\le yH^{\alpha_i},
 \qquad H^{1-\alpha_i}/(2y)\le b_i\le H^{1-\alpha_i}.
\]
Such a split is given, for instance, by crossing \(H^{\alpha_i}\) with the actual prime-factor prefix in a prescribed order. The positive bounds below can count all decompositions in those ranges, without treating a prefix choice as a free residue.

For \(\sigma\in\{1,-1\}\) set
\[
 X_\sigma=a_1b_3+\sigma a_2b_4,\quad
 Y_\sigma=a_3b_1+\sigma a_4b_2,\quad
 D_\sigma=a_1a_4-\sigma a_2a_3 .
\]
These are actual recombined products and the actual integer step in the second-column progression. Both \(X_\sigma,Y_\sigma\) are nonzero: for the negative sign they are differences of two coprime integers from the opposite prime supports, both greater than one at these scales. Require \(D_\sigma\ne0\). For the positive sign this holds automatically if the two primitive rows \((a_1,a_2),(a_3,a_4)\) have different prescribed scales in at least one coordinate; for the negative sign it is positive.

## 1. Split a real common divisor by its determinant part

Let \(q\) be any positive divisor of both \(X_\sigma,Y_\sigma\), and put \(e=\gcd(q,|D_\sigma|)\), \(f=q/e\). We do **not** require \(e,f\) to be coprime. If \(e,f\) lie in dyads with lower scales \(H^u,H^v\), respectively, the number of true factored words in that sector is at most
\[
 H^{\left(\sum_i\alpha_i+
       (2-\alpha_1-\alpha_2-u)_+
       +(1-\alpha_3-\alpha_4-v)_+\right)/3+o(1)} .                \tag{1}
\]
One may also interchange the two actual sum sides.

* Fix the four actual \(a_i\), at cost \(H^{\sum_i\alpha_i/3+o(1)}\), and choose \(e\) from the subpower divisor menu of the nonzero \(D_\sigma\).
* The first pair of true cofactors \((b_1,b_2)\) is primitive and lies in the index-\(e\) lattice through the origin given by \(a_3b_1+\sigma a_4b_2\equiv0\bmod e\). Its population is
  \(H^{o(1)}(1+H^{2-\alpha_1-\alpha_2}/e)^{1/3}\). For completeness, the genuine short-marker proof works for this **unequal** box. Write \(B_i=H^{1-\alpha_i}\) for the two upper heights. Choose \(1\le M_i\le B_i\) with \(M_1M_2=\max(1,cB_1B_2/e)\) for a sufficiently large fixed \(c\); bounded \(e\) can be paid by the unrestricted pair count. For each coordinate take its actual greedy mark at \(M_i\), or the coordinate itself if it is shorter. The reduced pair is primitive and in the box with side upper bounds \(B_i/M_i\). Fix the two marks \(m_1,m_2\). The coefficients \(a_3m_1,a_4m_2\) are coprime by the **full cross-shore** condition, even if an individual mark is not a unit modulo \(e\). Thus the reduced homogeneous lattice still has index \(e\). The determinant of any two reduced points is an integer multiple of \(e\) smaller than \(e\) in absolute value; primitive positive proportional pairs coincide. The genuine mark menu costs \(H^{o(1)}(M_1M_2)^{1/3}\).
* The selected pair fixes the literal \(s,Y_\sigma\). Now recover \(q\) from the divisor menu of the nonzero **actual** \(Y_\sigma\), keeping only candidates with the specified \(e\). The real equal-sum line \(a_3b_3+a_4b_4=s\) has primitive integer direction \((a_4,-a_3)\). Along it \(X_\sigma\) increments by \(D_\sigma\); the soluble steps for \(q\mid X_\sigma\) lie in one class modulo \(f\). The actual \(b_3\) is in a translated progression of step \(a_4 f\), so there are at most \(H^{o(1)}(1+H^{1-\alpha_3-\alpha_4}/f)^{1/3}\) true \(b_3\)'s and \(b_4\) is forced. For a nonunit progression, divide by the actual gcd of its residue and step (smooth if any true root exists); the real interval-length to step ratio is unchanged. In the reduced unit progression a genuine smooth mark longer than the number of indices marks at most one index. This gives the stated cap with the \(+1\) also at saturation.

Every \(q\) above can be chosen as the actual gcd, or as a true allowed divisor. No independently specified modulus inventory is paid. The following identity keeps one original additive difference:
\[
          a_1a_2Y_\sigma-\sigma a_3a_4X_\sigma
                       =-\sigma D_\sigma h .
\]
Thus \(f\mid h\) for every word in (1). If \(q\) is \(y\)-rough, all four \(a_i\) are units modulo \(q\); conditional on \(q\mid Y_\sigma\), \(q\mid X_\sigma\) is then **equivalent** to \(f\mid h\). In particular when \(e=1\) this is a genuinely large rough divisor of the physical gap with one **additional** recombined congruence, not the determinant-zero condition in the [balanced high-content note](polylog-friable-energy-balanced-high-content.md).

Take, concretely, \(\alpha_1=\alpha_2=1/5\) and \(\alpha_3=\alpha_4=1/10\). Then \(|D_\sigma|\le H^{3/10+o(1)}\), so the first-column term never hits its floor. The exponent in (1) is
\[
             \frac{2.2-u+(0.8-v)_+}{3}.
\]
For the unsaturated second column this is \(1-(u+v)/3\); when \(v\ge0.8\) it is at most \(11/15\). Thus \(q\ge H^{3/4+\epsilon}\) gives a strictly paid sector, even if \(q\) does not divide \(s\) and is coprime to \(D_\sigma\). More generally the same uniform threshold follows from \(\alpha_3+\alpha_4<1/4\) and \(\max(\alpha_1+\alpha_4,\alpha_2+\alpha_3)<2-\alpha_1-\alpha_2\), with fixed margins and a nonzero \(D_\sigma\).

## 2. A true short signed window lowers the modulus threshold

With the concrete \(1/5,1/10\) split, take \(\sigma=-1\). Suppose the actual \(Y_-\) lies in one interval of width \(O(H^\zeta)\), \(1/2\le\zeta\le4/5\), fixed after \(A,b_1\) if desired but before choosing \(b_2,q\). This is a real window for the **recombined** difference, not a restriction on the height of an original root. Both individual products defining \(Y_-\) are of scale \(H^{9/10+o(1)}\).

For fixed \(A,e\), put \(d=\gcd(a_4,e)\). Since \(\gcd(a_3,a_4)=1\), a true solution of \(e\mid Y_-\) has \(d\mid b_1\). After choosing this actual \(b_1\), the true \(b_2\) lies in a real interval of width \(O(H^\zeta/a_4)\) and in one residue class modulo \(e/d\). Using the genuine smooth progression cap twice gives
\[
    H^{o(1)}
    \left(\frac{H^{4/5}}d\;\frac{H^\zeta d}{a_4e}\right)^{1/3}
                  \ll H^{(7/10+\zeta)/3+o(1)}e^{-1/3}.           \tag{3}
\]
Here \(d\le a_4\), \(e\le H^{3/10+o(1)}\), and \(\zeta\ge1/2\) give a fixed polynomial margin in the nominal interval-length to step ratio, so (3) has not silently dropped the \(+1\). The first cap uses division of the actual smooth \(b_1\) by \(d\); the second is the actual possibly nonunit translated progression.

Now recover \(q\) from the nonzero \(Y_-\) exactly as before. If \(f\le H^{4/5}\), the entire count is
\[
                         \ll H^{(2.1+\zeta)/3+o(1)}q^{-1/3}      \tag{4}
\]
in a dyad for \(q\). For the origin window \(|Y_-|\le H^\zeta\), \(q\le|Y_-|\) ensures this unsaturated case. For a **translated** window the width does not bound \(q\), and the separate case \(f>H^{4/5}\) instead costs at most \(H^{(1.3+\zeta)/3+o(1)}\le H^{7/10+o(1)}\). In particular \(\zeta=2/3\) pays \(q\ge H^{31/60+\epsilon}\) with a fixed margin, in either window formulation. The true divisor conclusion \(f\mid h\) remains valid.

There are finite genuine examples, not an asymptotic lower bound. At \(H=4096,y=23\), take \(n=(2366,2565,2744,2187)\), \(a=(14,9,4,3)\), \(b=(169,285,686,729)\). These are the stated increasing-prime prefixes, and the opposite prime supports are disjoint. Then \(Y_-=-179\), \(X_-=3043\), the rough prime \(q=179\) is coprime to \(D_-=78\), \(q\nmid s=4931\), and the original \(h=179\). Replacing only \(a_1\) by the other permissible true prefix \(7\) gives \(Y_-=497\), \(X_-=-1759\), of gcd \(1\). True reallocations can change the modulus, but neither a short signed window nor a large common divisor is forced by the original equality. No estimate for the remaining words follows from (1)–(4).
