# Lower conductor for the physical prime-power cubic digit receiver

**Unrestricted scalar eighth moment OPEN.** This improves the conductor in the existing genuine [prime-power digit receiver](support-physical-prime-power-middle-digit-cubic-receiver.md) from \(M^{5/2+\epsilon}\) to \(M^{5/3+\epsilon}\). It still treats a supplied digit deck and does not assert that a general high set supplies one.

Let \(P(x)=x^3+\kappa x\) be fixed, \(p\ge5\), and \(p\nmid\kappa\) when \(\kappa\ne0\). Set \(L=p^m,\ B=L^2,\ q=B^d\). Assume \(\log\log M=o(\log L)\), \(\log L=o(\log M)\), and
\[
                   M^{5/3+\epsilon}\le q\le M^{C_0}.
\]
For any unit \(\lambda\bmod q\), translate \(c\), and intervals \(I_i\) of at most \(L^{1+o(1)}\) consecutive integers, there is a fixed \(\delta>0\) (with the margins below fixed) such that
\[
 \#\left\{1\le x\le M:\lambda P(x)\bmod q\ \in\
         c+\sum_{i=0}^{d-1}B^i I_i\right\}\ll M^{1/2-\delta}.       \tag{1}
\]
The modulus margin can be reduced to any smaller fixed positive \(\epsilon\). Integer depression transfers this to a fixed general integral cubic at its good primes (and permits the corresponding fixed raw height factor).

## 1. Longer genuine high-part block

Use the same mixed radix as §§1–2 of the earlier receiver. A mixed pattern modulo \(RB^d\), \(R=p^r\le B\), has a translated initial interval of at most \(R\) residues, followed by full intervals of width at most \(KL\), \(K=L^{o(1)}\). Dividing after an exact \(p^\nu\)-congruence leaves this form, with a possibly changed \(R\); the partial initial block is kept in full for upper bounds. For any \(p^a\) no greater than the mixed conductor the number of admissible residues is
\[
                          \le p^{a/2}M^{o(1)}.                  \tag{2}
\]
Indeed there are at most two incomplete blocks, costing \(B^{O(1)}\), and \(K^{O(\log M/\log B)}=M^{o(1)}\) in the complete blocks. We will use this for \(a\) near the raw length, not just at the conductor.

Consider a normalized cubic \(Q\) with \(Q'=c_0+p^w R_1\) and with \(Q'\) and \(R_1'\) units at all retained roots. We allow a unit multiplier in \(Q\). Put \(e=\log_p B\), choose \(s\in[0,e)\) so that \(w+s+r=ev\), and let \(j\) be the smallest integer for which
\[
 Z\le RB^{j+\ell},\qquad \ell=\lfloor\tau j\rfloor,\qquad
              0<\tau<1/5 .
\]
The interval of true normalized roots has length \(\le Z\) and is covered by at most two translates of a raw block of this length, with the normalization unchanged under integer translations. Assume \(Z=M^{\Omega(1)}\), \(d\ge2j\), and take fixed \(\eta,\alpha>0\) with
\[
       0<\eta<1/2,\qquad v\le\alpha j,\qquad
                  \eta(1-\tau-\alpha)>2\tau.                   \tag{3}
\]
Such \(\eta,\alpha\) exist for every \(\tau<1/5\).

A slope \(\sigma\bmod B\) is bad if \(z_2\equiv\sigma z_1\bmod B\) for some nonzero integer vector of sup norm at most \(D=\lfloor L^\eta\rfloor\). The bound is **\(O(D^2)\)**, not the earlier \(O(D^3)\). Here \(z_1=0\) is impossible since \(D<B\). For fixed \(z_1\ne0\), \(g=(z_1,B)\le D\); only multiples of \(g\) can occur as \(z_2\). For each there are \(g\) slopes, so this gives at most \(g(1+2D/g)\le3D\) slopes per \(z_1\). No invertibility of the actual difference modulo \(B\) is used.

Write the actual roots as \(z=a+RB^j y\), \(0\le y<B^\ell\). The original unit condition allows at most \(L^{j+o(j)}\) actual low parts \(a\), since all but the initial mixed radix and first full block are read through a unit linear digit map. For each \(a\), there are at most \(L^{\ell+o(j)}\) high parts \(y\): \(\ell\le j\), and the next \(\ell\) score digits see precisely the unit multiple \(yQ'(a)\) up to a fixed translation. If \(y,y'\) are both retained and agree modulo \(p^s\), their actual difference \(h=p^sB^u b\), with \(B\nmid b\), gives the derivative digit condition for \(bR_1(a)\) on \(j-u-v\) full mixed blocks, in the same digit boundaries as the original \(Q(a)\). This is exactly the Taylor, signed low-digit cancellation, subtraction of \(p^s b c_0\), and division in §1 of the earlier receiver. All these operations occur before regarding any common digit as a modular line.

If no actual pair has good slope \(bR_1'(a)/Q'(a)\bmod B\), the genuine branching in each \(p^s\) class is \(1+O(L^{2\eta})\) at each level: use any one child and compare to another child by actual representatives, which gives distinct normalized \(b\bmod B\). This is valid even if a child difference is a nonunit modulo \(B\). Thus this branch has size
\[
                     L^{j+2\eta\ell+o(j)} .
\]
The factor \(p^s\le B\), end points, and first blocks are included in \(o(j)\). On the other branch, mark one genuine good \(h\) for each \(a\), and sum over fewer than \(2B^\ell\) integers \(h\ne0\). At each of the common \(j-u-v-1\) full blocks after the initial digit, the two output digits lie on an affine line of good slope \(bR_1'(a)/Q'(a)\) in a square of side \(O(KL)\). The homogeneous lattice has determinant \(B\) and first vector of length \(>L^\eta\); there are \(O(1+K^2)\) parallel lattice rows through the square if it contains two points, and \(O(1+K L^{1-\eta})\) points per row. Hence the common digit possibilities save \(L^{\eta}\) per block up to \(L^{o(1)}\). The bound, including all \(h\) and high parts \(y\), is
\[
                      L^{j+\ell+2\ell-\eta(j-\ell-v)+o(j)} .
\]
The two losses relative to \(L^{j+\ell}\) are positive constant multiples of \(j\) by (3). Minimal \(j\) gives \(RB^{j+\ell}\le Z B^{O(1)}\), so this is \(O(Z^{1/2-c_1})\) for some \(c_1=c_1(\tau,\eta,\alpha)>0\); the ambient \(M^{o(1)}\) is absorbed for \(Z=M^{\Omega(1)}\). The conductor requirement here is \(RB^{2j}\), which is at most \(Z^{2/(1+\tau)}B^{O(1)}\), without any claim of further score digits or any additive relations among the high-part roots.

## 2. All valuation ranges are genuine integer root counts

Take \(\tau<1/5\) so near \(1/5\) that \(\lambda_0=2/(1+\tau)<5/3+\epsilon/4\), and choose \(\eta,\alpha\) as in (3). In this section the letter \(\lambda_0\) is an exponent, not the score multiplier. Normalize as in §3 of the earlier receiver:

- Pure cubes \(p^\nu\parallel x\) divide score by \(p^{3\nu}\), leaving a unit-derivative cubic with \(w=0\).
- At a critical unit root of a nonpure cubic, write \(x=a_\nu+p^\nu z\), \(a_\nu\) the canonical representative of the simple \(p\)-adic critical root modulo \(p^\nu\), \(\nu=v_p(P'(x))\). Translate by \(P(a_\nu)\), divide by \(p^{2\nu}\). The normalized first and second derivatives are units on the true \(\nu\) layer.
- If \(p^\nu\parallel x\), \(\nu\ge1\), in a nonpure cubic, divide by \(p^\nu\); then \(Q=\kappa z+p^{2\nu}z^3\). It has unit first derivative and \(w=2\nu\), \(R_1=3z^2\) up to a unit multiplier. At \(p\)-unit noncritical roots both derivatives are already units.

There are at most two critical residue classes and \(O(\log M)\) finite valuation layers. Exact critical roots contribute \(O(1)\); on each nonempty normalized layer \(z\) has true interval length \(Z\ll 1+M/p^\nu\), with normalized conductor \(q_0=q/p^{b\nu}\) for the indicated \(b\in\{1,2,3\}\). When doing the middle-band count below the stated conductor has strictly positive exponent, so these divisions actually exist.

Write \(t=\nu\log p/\log M\). Fix a small \(\beta>0\) satisfying \(3\beta<\epsilon/4\) and \(2\beta(1+\tau)/(1-\beta)<\alpha/2\). On \(t\le\beta\),
\[
 \frac{\log q_0}{\log M}\ge 5/3+\epsilon-3\beta,\qquad
       Z^{\lambda_0}B^{O(1)}\le M^{5/3+\epsilon/4+o(1)}.
\]
Moreover \(v/j\le2\beta(1+\tau)/(1-\beta)+o(1)\) even in the worst \(w=2\nu\) branch. Both inequalities have fixed margins; apply §1. On \(\beta<t\le 51/100\), use only the score residues modulo \(p^a\), with \(a\) the largest integer for which \(p^a\le\min(q_0,Z)\). Since \(p=M^{o(1)}\), this loses a subpower; each admitted score residue has at most three normalized \(z\)-classes among roots with unit first derivative, by the simple-root lifting from modulus \(p\). By (2) the count is at most
\[
                      M^{o(1)}( Z p^{-a/2}+p^{a/2} ).
\]
If \(q_0\ge Z\), it is \(M^{(1-\beta)/2+o(1)}\). If \(q_0<Z\), the worst case is \(b=3\) and the first term is bounded by
\[
                M^{\,1-(5/3+\epsilon)/2+t/2+o(1)}
                    \le M^{253/600-\epsilon/2+o(1)} .
\]
The second term is no larger up to subpower. Finally, \(t>51/100\) places the true raw integer \(x\) in one congruence of modulus \(p^{\lceil(51/100)\log_p M\rceil}\), either at zero or at its chosen critical root. That gives \(O(1+M^{49/100})\) without any score requirement. Summing the actual layers proves (1).

## 3. Relation to the measured scalar deck

The conversion in §4 of the earlier receiver depends only on the output root-count saving (1), not on its former conductor threshold. In particular when \(M\asymp n^2\), the original real deck of \(L\) samples along each nested phase coordinate with one common real offset cannot retain an \(n^{-o(1)}\) fraction of near-top values \(n^{1-o(1)}\), already for \(q\ge M^{5/3+\epsilon}\). The original complex weights of modulus \(\le1\) are allowed; no independent offsets, phase replacement, or new probe primes are used. At the hard middle amplitude \(n^{3/4+\gamma}\), the pair-padding conversion generally produces far too few roots to contradict (1). Small doubling alone still has not provided a digit-deck form at this or any conductor.
