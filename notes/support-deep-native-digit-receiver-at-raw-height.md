# Deep true differences lower the physical digit-deck cutoff to the raw height

**Unrestricted scalar cubic eighth moment OPEN.** The lower-conductor receiver can mark a genuine pair at a **deep** radix level. Its normalized difference is then short even though the high raw parts range almost as far as the low raw part. This is a cutoff improvement on the same supplied actual phase tests, not a deduction of a deck from a general large scalar level.

Fix the radix \(B=L^2=p^{2a}\), \(q=B^d\), the asymptotic conditions \(\log\log M=o(\log L)\), \(\log L=o(\log M)\), and \(q\le M^{C_0}\). As before exclude \(p=2,3\) and the fixed bad primes of a fixed integral cubic after integer depression. We allow independent unit multipliers \(\lambda_i\) and arbitrary real centers in the nested tests \(\|\lambda_i P(x)/B^i-c_i\|\le L^{-1+o(1)}\), all \(1\le i\le d\). The following are uniform power-saving root counts:
- For a nonpure depressed cubic \(P(x)=x^3+\kappa x,\ \kappa\ne0\), \(q\ge M^{1+\epsilon_0}\) suffices for \(O(M^{1/2-c})\) actual roots \(1\le x\le M\).
- For \(P(x)=x^3\), \(q\ge M^{3/2+\epsilon_0}\) suffices for the same conclusion on **all** roots. Already \(q\ge M^{1+\epsilon_0}\) suffices on the roots with \(v_p(x)\le\beta\log_p M\), for \(\beta>0\) small in \(\epsilon_0\).

Here and below margins are fixed before passing to large heights. The ordinary common-multiplier digit boxes are covered: when the output is lifted by its actual translated digits, the last digit's width on coordinate \(i\), plus the preceding smaller digits, gives a translated arc of the requisite size. The converse is not needed.

## 1. Do not enumerate the original long difference

Use the mixed initial radix \(R=p^r\le B\), the first derivative decomposition \(Q'=c_0+p^w R_1\), and actual units \(Q'\), \(R'_1\) as in the [original middle-digit proof](support-physical-prime-power-middle-digit-cubic-receiver.md#1-the-two-simultaneous-digit-constraints-on-the-actual-low-part). To avoid a notation collision, \(Q\) here is the normalized polynomial. Take \(j\) minimal with \(Z\le R B^{j+\ell}\), but now set \(\ell=\lfloor\tau j\rfloor\) for **any fixed \(0<\tau<1\)**. The normalized modulus requirement is at least \(RB^{2j}\), which is \(Z^{2/(1+\tau)}B^{O(1)}\). Put \(e=\log_p B\), choose \(s\in[0,e)\) so \(w+s+r=ev\), and assume \(v\le\alpha j\) for fixed \(\alpha<1-\tau\). All intervals have width \(H=L^{1+o(1)}\) per full digit. We only use this local count for \(Z=M^{\Omega(1)}\).

Write actual \(z=x_0+RB^j y\), \(0\le y<B^\ell\), with \(x_0\) the low part. Cover a real raw interval of length \(\le RB^{j+\ell}\) if necessary by two translated full integer blocks; translating the polynomial preserves the displayed decomposition and allows a changed constant \(c_0\). The first \(j\) tests give at most \(L^{j+o(j)}\) low parts satisfying the true units, and the first \(\ell\) higher tests give at most \(L^{\ell+o(j)}\) admissible \(y\)'s per \(x_0\). Both statements expose each next digit through the actual unit derivative of the polynomial (in \(y\) the expression is affine modulo \(RB^{2j}\)). In particular **for every \(k\le\ell\)** there are at most
\[
                        p^s H^{k} \le L^{k+O(1)+o(j)}
\]
prefixes \(y\bmod p^sB^k\) across all \(p^s\) classes, given \(x_0\): first use the \(k\) actual unshifted \(B\)-digit tests, then pay the at most \(p^s\le B\) extra residues **once**. We do not bound each early shifted digit as if it were an independently observed full output block.

Choose fixed \(0<\eta<1/2\) and
\[
 0<\xi<\min\left(\tau/2,\ \eta(1-\tau-\alpha)/8\right),
                   \qquad u_0=\ell-\lfloor\xi j\rfloor .
\]
Partition the \(y\)'s by \(y\bmod p^s B^{u_0}\). At any node from this level onward, two distinct actual children give a genuine difference \(h=p^sB^u b\), \(B\nmid b\), \(u\ge u_0\). The derivative tests for \(bR_1(x_0)\) exist on \(j-u-v\) full blocks with the exact same mixed-radix boundaries as the \(Q(x_0)\) tests, by subtracting the two higher true score conditions and the constant term, then dividing by the prescribed \(p\)-power. With independent units their line slopes are unit ratios times \(bR_1'(x_0)/Q'(x_0)\), as in the [independent-unit proof](support-physical-twisted-prime-power-phase-deck.md#1-arithmetic-extension-nested-arcs-not-a-common-digit-multiplier). Use its union of \(O(d^2)\) palettes but the [quadratic-size slope count](support-lower-conductor-prime-power-cubic-digit-receiver.md#1-longer-genuine-high-part-block): the number of bad base slopes is \(O(d^2 L^{2\eta})=L^{2\eta+o(1)}\).

There are two branches.

1. If no actual difference with \(u\ge u_0\) has good slope, every true node from level \(u_0\) onward has at most \(1+L^{2\eta+o(1)}\) children. Fix a child and compare it with any other child using actual representatives; the distinct normalized \(b\bmod B\) give distinct base slopes since the derivative ratio is a unit. Together with the early-prefix bound this gives
\[
                       L^{u_0+2\eta(\ell-u_0)+o(j)}
\]
true high parts per low part. This saves \((1-2\eta)\xi j+o(j)>0\) in the exponent relative to \(L^\ell\).

2. Otherwise mark one actual good difference with \(u\ge u_0\). For the derivative test and line count **only** the integers \((u,b)\) matter, including the known offset \(p^s b c_0\). Since the original \(y\)'s lie in \([0,B^\ell)\),
\[
               0<|b|<B^{\ell-u}\le B^{\ell-u_0}.
\]
There are \(O(jB^{\ell-u_0})=L^{2\xi j+o(j)}\) possible marks; one does not enumerate every original long \(h\). Fix such a mark. At every common full digit after the first one, the simultaneous original and derivative tests cost \(O(L^{1-\eta+o(1)})\) by the determinant-\(B\) line count of the earlier receiver. The number of common digits is at least \(j-\ell-v-O(1)\ge(1-\tau-\alpha)j-O(1)\). Sum over the marks and at most \(L^{\ell+o(j)}\) high parts per low part. The saving is at least
\[
                 (\eta(1-\tau-\alpha)-2\xi)j+o(j)>0.
\]

Thus in both branches the true count is \(O(Z^{1/2-c_1})\), since \(R B^{j+\ell}\ll ZB^{O(1)}\) by minimal \(j\). The only conductor exponent here is \(2/(1+\tau)\), which can be as near to **one** as desired. The second branch uses genuine differences within a true lattice prefix; arbitrary adjacent candidate digits are not valid substitutes for them.

## 2. Valuation cleanup and sharp scale obstructions

The true \(p\)-adic normalizations of the original receiver divide the score modulus by \(p^{b\nu}\), the true raw length by \(p^\nu\), and produce a unit first derivative in every layer. Here \(b=3\) for pure nonunits of raw valuation \(\nu\); \(b=2\) for a simple critical unit ball normalized at valuation \(\nu\); \(b=1\) for nonpure nonunits, then with \(w=2\nu\). A unit noncritical layer has \(\nu=w=0\). The latter two normalizations use the exact actual value at the residue representative and no new Taylor data.

Choose \(\tau<1\) with \(2/(1+\tau)<1+\epsilon_0/4\), and take \(\beta>0\) small so \(3\beta<\epsilon_0/4\) and \(v/j\le\alpha<1-\tau\) on \(\nu\le\beta\log_p M\), using \(v\le2\nu/e+O(1)\). Then \(\log(q/p^{b\nu})/\log M\ge1+\epsilon_0-3\beta\) dominates the local conductor requirement \(Z^{2/(1+\tau)}B^{O(1)}\). Apply §1 on these low-valuation layers in both the pure and nonpure case.

For the other layers use only the initial \(p^u\) score residue with \(p^u\) the largest power at most \(\min(q/p^{b\nu},Z)\), \(Z\asymp 1+M/p^\nu\). The target has at most \(p^{u/2}M^{o(1)}\) initial residues by counting complete mixed digit conditions one by one. Each score residue has at most three actual \(z\)-classes with unit derivative, by simple-root lifting. Thus the count is at most
\[
                         M^{o(1)}(Zp^{-u/2}+p^{u/2}).
\]
If the normalized conductor exceeds \(Z\), this saves \(\beta/2\) in the exponent of \(M^{1/2}\). Otherwise with \(t=\nu\log p/\log M\) and \(b\le2\), it is at most \(M^{1-(1+\epsilon_0)/2+(b/2-1)t+o(1)}\le M^{1/2-\epsilon_0/2+o(1)}\), up to the indicated valuation tail \(t\le1/2+\epsilon_0/4\). Above this tail, a single true root congruence (at zero or at one simple critical root) costs \(O(1+M^{1/2-\epsilon_0/4})\). In the pure case use \(q\ge M^{3/2+\epsilon_0}\) and tail \(t\le1/2+\epsilon_0/6\); the worst exponent just displayed is then at most \(1/2-5\epsilon_0/12\). Those upper limits ensure the normalized conductor still has a fixed positive exponent. Sum \(O(\log M)\) valuation layers. The same good-prime integer depression gives the corresponding conclusions for a fixed general integral cubic.

These thresholds are sharp in the conductor exponent for **uniform all-root** deck counts:
- If \(q\le M^{3/2}\), in pure cubes all real integer roots divisible by \(p^{\lceil v_p(q)/3\rceil}\) are admitted by the genuine zero-residue digit box. There are \(\ge M^{1/2-o(1)}\) such roots in this range.
- At \(q\le M\) in any good characteristic with a simple-derivative residue, that residue's roots lift bijectively to its output residue modulo \(p\). The digit box with every digit in \([0,L)\) has \(\sqrt q/p\) outputs in that residue modulo \(p\). Counting complete actual blocks of raw length \(q\) gives \(\gg M/(p\sqrt q)\ge M^{1/2-o(1)}\) hits. This uses actual polynomial values, not the assumption that the whole field's inverse-cube map is defined on a convenient real subinterval.

## 3. The least-height scalar application has the lower cutoff also for pure cubes

In the [whole-cell phase deck bound](support-whole-cell-phase-deck-minimal-root-receiver.md), use a least integer height \(M\), then least cardinality \(n\), counterexample to the fixed \(C_0 M^\epsilon n^5\) target. Take \(M\asymp n^2\) as in that application. For a genuine old near-top or middle-amplitude physical deck, the physical cells described there are exactly the nested arc tests of this note. Their width remains \(L^{-1+o(1)}\) because the pad cutoff \(W\) is polylogarithmic whenever the actual density is at least inverse-polynomial and \(V\ge1\).

For nonpure cubics, the all-root bound at \(q\ge M^{1+\epsilon_0}\) gives \(D_\star\le n^{1-c_2}\) directly. For pure \(P(x)=x^3\), use only the true roots with \(p\)-valuation \(\nu<\beta\log_p M\). The removed true roots are a subset of the single real dilation \(p^{\lceil\beta\log_p M\rceil}\mathbb Z\). By \(P(p^\nu z)=p^{3\nu}P(z)\), and exact Haar invariance for integer multiplication on the circle, their own eighth moment is bounded by the **same cubic** at smaller raw height:
\[
       \int |F_{\rm removed}|^8
                 \le C_0 M^\epsilon n^5 M^{-\beta\epsilon}.
\]
For \(P(x)=a(x-r)^3+c\) with fixed rational center \(r=B_0/D_0\), choose the dilation \(p^{\nu'}\equiv1\bmod D_0\) with \(\nu'\) below the cutoff by at most a fixed constant. The map \(y=r+(x-r)/p^{\nu'}\) sends removed roots to integers by the choice of exponent, and \(P(x)=p^{3\nu'}P(y)+(1-p^{3\nu'})c\). There are only \(O_P(1)\) resulting roots \(y\le0\); remove them directly. The others have raw height \(\ll M/p^{\nu'}+O_P(1)\) and the same fixed cubic moment. In all cases the true removal cost is a fixed power below the target.

Markov bounds the removed high values on the real circle (and thus on the original selected dyad) at its genuine threshold. Either the original portion already costs \(C_0 M^\epsilon n^{5-c_3}\), or it retains a fixed fraction of its measure at threshold \(V/2\) for the remaining sum. The arithmetic cell bound on those true low-valuation roots and the unchanged real positive padding show that any actual \(V\)-dyad on a supplied dense good prime-power deck is power-paid at \(q\ge M^{1+\epsilon_0}\), **also for the pure cubic**. This target-scale payment uses smaller height only on the physically removed dilation, not on a changed polynomial with synthetically rescaled coefficients. No claim is made for an unprovided arbitrary high-amplitude deck; in the lower middle band there is already the separate unconditional [additive expansion obstruction](support-original-interval-comb-cover-forcing.md#3-an-unconditional-expansion-obstruction-for-the-true-middle-high-set).
