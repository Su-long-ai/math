# Exact depth and a whole-packet price for the projective score-prime branch of the fixed pencil

**Unrestricted scalar \(E_8\) OPEN.** This is a restricted receiver inside the [fixed (2,3) canonical isogeny support](https://github.com/Su-long-ai/math/blob/0a5a5024e82c708a31c653149a3adb10738373bf/notes/original-fixed-isogeny-prime-support-and-local-square.md), specifically at actual primes \(p\mid s\). It does not assume the support lies in that branch and does not price generic primes coprime to \(s\).

Work on the true normalized cubic \(f(z)=z^3+\kappa z\), actual roots of size \(M\), with the usual nonzero-score gates and polynomial-height bounds. At an upper shore write \(h=x-y,\ k=u-v,\ H=x^2+xy+y^2+\kappa,\ K=u^2+uv+v^2+\kappa\), \(s=hH-kK,\ N=kH-hK\), and \(X=N/s\). Let \(Y=N'/s\) be the lower ratio. Put \(A_t=s^4F_{X,Y}(t)\), \(t=2,3\), nonzero. The prime \(p>3\) under consideration divides \(s\) and has \(\nu=|v_p(A_2)-v_p(A_3)|>0\), i.e. genuinely survives reduction of the fixed pencil ratio. Screen from the actual upper first chord the primes dividing \(H\ne0\), as an allowed two-root unary list. Write \(a=v_p(s)\).

## 1. Finite upper ratios and the exact equal-gap cut

If the upper projective \(X\) is finite at p then \(v_p(N)\ge a\). The exact identity
$$
                    hs-kN=(h^2-k^2)H
$$
therefore gives \(p^a\mid h^2-k^2\) after the upper chord's indicated screen. This uses the **whole prime power in the actual s**, not just the squarefree prime name. For any set of such primes, their combined \(p^a\)-product is \(O(M^2)\) unless \(h=k\) or \(h=-k\) exactly. Those exact rows have only \(L=M^{o(1)}\) true representations for each nonzero s: if \(h=k\), then \(s=3h(x-u)(x+u-h)\), so divisors give h and both heads. If \(h=-k\), then \(h\mid s\) and \(s/h=H+K\) is a fixed sum of two midpoint squares up to fixed constants and the known \(h,\kappa\), and a degree-two norm divisor bound gives only \(L\) integer midpoint pairs. These row exceptions are globally paid by \(L\) times the full first moment of the other shore. In particular at \(p>4M\), the finite-upper branch is already paid (over any fixed constant rescaling of the raw heights, change 4 accordingly).

## 2. Infinite upper ratios: true lower residue and a depth floor

If X is infinite projectively, the homogeneous pencil at that port reads \((Y-t)^2\). Hence Y is finite at p, \(Y\equiv t\bmod p\) for the unique \(t\in\{2,3\}\) dividing the reduced ratio on its respective side. Set
$$
             d=a-v_p(N)>0,\qquad e=v_p(Y-t)>0.
$$
Put \(w=1/X\). The exact homogeneous port is
$$
       w^2 F_{X,Y}(t)=(Y-t)^2-2w(Y+t)(Yt-1)+w^2(Yt+1)^2 .
$$
At \(Y\equiv t\) its linear coefficient in w is a p-unit, since \(p>3\). The other fixed port is a p-unit there. It follows that \(\nu=\min(2e,d)\) when \(2e\ne d\); at equality cancellation may only increase the valuation. In all cases
$$
                      e\ge \big\lceil\min(d,\nu)/2\big\rceil .
$$
In particular \(a=1\) at an infinite-upper prime forces \(d=1\) and \(\nu=1\) exactly. An actual long squarefree support of such primes does not, by itself, yield extra depth at any one of them.

**Raw lift at the finite constant port.** Suppose on the finite receiving side \(p\nmid hH\) in its actual raw coordinates. Because \(Y\equiv 2\) or \(3\) and \(p>3\), both \(s\pm N'\) have exact valuation \(a\). The identities \((h+k)(H-K)=s+N'\) and \((h-k)(H+K)=s-N'\) give \(k\equiv \sigma h,\ K\equiv\sigma H\pmod{p^a}\) with \(\sigma=\pm1\); the corresponding small gap and cofactor differences have exact order \(a\). For \(\sigma=+1\), if the midpoint \(x+y\) is a p-unit then
\[
 H-K\equiv3(y-v)(y+v+h)\pmod {p^a}.
\]
The two factors cannot simultaneously vanish mod p. Hence the actual raw lower chord is either congruent to the upper chord or to its signed reflection \((-y,-x)\) modulo \(p^a\). For \(p^a>4M\) this means literal equality or literal reflection, contradicting \(s\ne0\) for the normalized odd cubic. The other sign gives the \(H+K\) conic, not the same endpoint congruence. Neither a positive-sign supply nor the midpoint-unit gate is implicit in the canonical projection.

## 3. A cumulative packet upper with no late p-name cost in this branch

Let \(R\) be any squarefree product of the infinite-upper primes just described. It divides the **already exact \(s\)**, so there are only \(L\) possible names at any one level. Put \(g=\gcd(N',s)>0,\ a_0=N'/g,\ b_0=s/g\). Finiteness of the lower ratio gives \(R\mid g\) and \(b_0\) a unit at every factor. At the respective ports \(a_0\equiv 2b_0\) or \(3b_0\bmod p\). Except at exact \(N'=2s,3s\), which the fixed \((s,N)\) receiver pays globally, this implies
$$
                     R\ll \min\{g,M^6/g^2\}\ll M^2 .
$$
Indeed \(R\mid(a_0-2b_0)(a_0-3b_0)\). The estimate is for the whole infinite-upper product using both ports, not a multiplication of two individual \(M^{3/2}\) bounds. Together with §1 the whole \(p\mid s\) radical outside the explicit upper unary screen is \(O(M^4)\) after the paid exact exceptions, with the infinite-upper part alone \(O(M^2)\).

For an upper bound on actual rows, use the stronger named patch
$$
             D=\prod_{p\mid R}p^{\lceil\min(d_p,\nu_p)/2\rceil}.
$$
Every \(D\) divides \(g\), since the finite side gives \(v_p(g)=v_p(s)\) and the prescribed exponent in \(D\) is at most \(v_p(s)\). In particular \(D\) is an early divisor of \(s\) (even though the true \(\nu_p\) was initially pair-dependent), with only \(L\) possible names from this exact level. Given \(s,R,D,g\), there are at most \(L\) CRT residues for \(a_0\bmod D\) from the two possible ports at each p. Its absolute size is \(O(M^3/g)\). Therefore for each actual upper row the possible actual opposite lower rows with such a named patch number
$$
         \ll L(1+M^3/(gD))\le L(1+M^3/D^2),
$$
by the genuine fixed-\((s,N')\) receiver, including the divisor menus for \(R,D,g\). In particular every substock with \(D\gg M^{3/2}\) is paid at \(Ln^4\); already \(R\gg M^{3/2}\) suffices since \(D\ge R\). This is a count of the original eight physical roots, not just a count of target abscissa residues. It does not say that the original outside radical must land at \(p\mid s\), or that an earlier early-\(Q\) theorem with \(s\) a unit can be applied to this branch.

[Regression](https://github.com/Su-long-ai/math/blob/bcc2154fb2b7cfbe67ca7f708ba07c36503085e0/experiments/support-fixed-pencil-projective-score-depth.js) checks 880 exact eight-private-root contacts across three integer cubics, including 16 higher infinity-depth contacts, and 5,400 separate integer-label controls of the homogeneous valuation formula. The latter are algebraic depth controls, not auxiliary assertions about physically realizable octets or about excess.
