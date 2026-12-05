# Three p-adic digits do not bound the genuine fresh ordinary-pole count

The [true root-scale ordinary-prime law](support-denominator-gap-overheight-packet.md#6-genuine-root-scale-gap-prime-law-and-adaptive-early-list-obstruction) suggests a precise positive route: at critical height an upper of order \(n^{4+o(1)}\) for the genuinely nonzero ordinary congruence \(j(E)=r(F)\bmod p\) on the **exact integer** cubic level, for suitably many \(p\asymp n\), would yield a fifth-scale bound. The following is a real integer obstruction to replacing that exact scalar level by equality merely modulo \(p^3\). It retains all eight signed raw residues private, a true simple reduced additive pole on one physical port, a unit on the other port, and a unit level. It does **not** furnish any exact-level supercritical counterexample, nor one fixed set working simultaneously for a broad bank of \(p\)'s.

## 1. Real Hensel roots and one early choice of calibration

Let \(p\equiv2\pmod3\) be a prime tending to infinity, and fix one sufficiently large absolute constant \(K\), later with \(p>K\). Work with the actual integer cubic \(f(x)=x^3\). For \(r\in\mathbb F_p^\times\), let \(s_r\in[1,p-1]\) be the representative of \(r^3\bmod p\). For \(h\in\mathbb F_p\) let \(x_r(h)\in[1,p^2)\) be the unique real integer satisfying
\[
       x_r(h)\equiv r\pmod p,\qquad
       f(x_r(h))\equiv s_r+ph\pmod{p^2}.
\]
Existence and uniqueness use the unit derivative \(3r^2\). Put
\[
        A_h=\{x_r(h)+p^2k:r\in\mathbb F_p^\times,\ 0\le k<K\}.
\]
These are \(n=K(p-1)\) genuinely different positive integers, of actual height \(M\asymp Kp^2\asymp n^2\). Raw classes modulo \(p\) have multiplicity exactly \(K\). **Actual scores modulo \(p^3\) are injective on \(A_h\)**: the first digit reads \(r\), since \(p\equiv2\bmod3\), and once \(r\) is given the top branch digit changes by the unit \(3r^2 k\) modulo \(p\).

There exists a single \(h\) for which the base gap energy modulo \(p^2\) is \(O(p^2)\). Indeed, at an ordinary residue difference \(c\ne0\pmod p\), any permissible directed base pair has residues \(r,r-c\) and
\[
 x_r(h)-x_{r-c}(h)
 \equiv x_r(0)-x_{r-c}(0)+ph\, L_c(r)\pmod{p^2},\quad
 L_c(r)=\frac1{3r^2}-\frac1{3(r-c)^2}.
\]
The rational function \(L_c\) is nonconstant with bounded fibres (it has its actual two distinct double poles). For any two configurations with different slopes there is at most one matching \(h\); equal-slope ordered pairs cost \(O(p)\) per \(c\) even if all their constants match. The \(c=0\) base contributes \(O(p^2)\) directly. Average over \(h\) and fix a good calibration. For the expanded set \(A=A_h\), the ordinary gap counts \(m_J\) modulo \(p^2\) then satisfy
\[
                            \sum_{J\bmod p^2}m_J^2 \ll K^4p^2.       \tag{1}
\]
Each base pair gives \(K^2\) real pairs with its same gap modulo \(p^2\).

## 2. Modular scalar positivity with all literal pole gates

For \(E=(x,y,u,v)\in A^4\), put \(t_E=f(x)-f(y)-f(u)+f(v)\), \(j(E)=x-y\), \(k(E)=u-v\), and \(G(E)=f(x)-f(y)\). First restrict to \(t_E\not\equiv0\bmod p\) and to rows with their own four raw residues distinct up to sign. These discard \(O(K^4p^3)\) physical rows: for unit-level failure three raw residues fix the fourth by the cube permutation, and fixed raw aliases are equally cheap. Modulo \(p^2\), the public term \(ph\) cancels and \(t_E\) is a four-term signed sum of the representatives \(s_r\), in a true integer interval of length \(O(p)\). Hence \(t_E\bmod p^3\) has only \(O(p^2)\) possibilities, and the true cell \((t_E\bmod p^3,j(E)\bmod p)\) only \(O(p^3)\). The square count of rows in these cells is at least \(cK^8p^5\), with absolute \(c>0\), by Cauchy--Schwarz.

For an ordered pair \(E,F\) in such a cell, write \(r=j(F),s=k(F),D=G(E)-G(F)\). The following entire deletions cost \(O(K^7p^5)\), with absolute constants:

* **Cross-shore signed raw aliases.** Given \(E\), impose one prescribed residue for one actual slot of \(F\), coming from the bounded list of signed source residues. Choose its at most \(K\) lifts; a bound \(O(K^3p)\) for the full fixed cell follows by choosing an unconstrained real root, at most \(K\) lifts for the remaining upper-root residue prescribed by the common \(j\)-cell, and reading the last root from its specified score modulo \(p^3\). If the fixed slot is upper, the freely chosen root is one of the lower roots; if it is lower, choose the first upper root. In either direction the last score has at most one actual lift by the established score injection.
* **The other axis also marked.** Given source \(E\), require \(k(F)\equiv k(E)\pmod p\). Choose the actual first upper root of \(F\), then its mate from a prescribed residue in at most \(K\) ways. At the fixed nonzero lower gap residue, its true lower score equation modulo \(p\) is nonconstant quadratic in the lower tail, fixing at most two lower residue pairs. Choose one lower root in at most \(K\) ways and recover the other from the score modulo \(p^3\), costing again \(O(K^3p)\) per \(E\).
* **Depth-two upper-gap coincidence.** For \(j(E)\equiv r\pmod{p^2}\), (1) counts at most \(O(K^4p^2)\) ordered pairs of genuine upper chords. Their score difference is fixed modulo \(p^3\). There are \(n^2\) choices of one lower chord and at most \(n\) choices of the other at its specified score, because one may choose a root freely and read its mate by score injection. This is \(O(K^7p^5)\) in total. In particular exact gap coincidence is removed.

Take \(K\) larger than the fixed deletion-to-lower constants. We retain \(\gg n^5\) ordered **actual integer octets** at the same level modulo \(p^3\), with \(p\nmid t_Et_F\), all eight signed raw residues private, \(v_p(j-r)=1\), and \(p\nmid(k-s)\). The upper score difference \(D\) is a unit: modulo \(p\), if \(D=0\) and \(j=r\ne0\), the actual fixed-gap score difference factors as a nonzero scalar times \((y-y_F)(y+y_F+j)\); its vanishing would give an excluded signed raw alias. Thus the actual rational additive word
\[
                H=D\left(\frac j{j-r}+\frac k{k-s}-1\right)
\]
has **\(v_p(H)=-1\)**, and its literal angular unit is \(pH\equiv D j/((j-r)/p)\pmod p\). In this local obstruction the complementary score difference agrees with \(D\) *modulo \(p^3\)*, not necessarily over \(\mathbb Z\); that distinction is essential. One tiny finite exact regression explicitly verifies different real integer levels, the same residue level, the two raw gates and the angular unit.

Therefore an upper \(O(n^{4+o(1)})\) for the actual one-prime ordinary-pole selection cannot follow only from retaining the first three \(p\)-adic digits of the scalar equality, however the analysis handles its natural live chart. It must use the genuine integer equality, more digits, or actual compatibility of several primes for the **same global input**. This real obstruction does not establish failure of any of those stronger approaches.

[Runnable exact fixture](../experiments/check_support_fresh_ordinary_pole_three_digit_barrier.py).
