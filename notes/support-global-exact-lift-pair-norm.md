# The full divided-difference lift pair is divisor-thin globally, not just at a fixed anchor

Input: [B03 exact lift-pair checkpoint, §2](https://github.com/Su-long-ai/math/blob/6ad8a2fb/auxiliary/B03/checkpoint-02-fixed-anchor-lift-pair-and-k0.md) already proves at most four lifts **per actual anchor**. [B01](https://github.com/Su-long-ai/math/tree/8f6f122e/auxiliary) already gives the \(O(M^\varepsilon n)\) bound at fixed first lift and its low-height slope union. We do not re-claim either result. Here full \((k,m,U,V)\) away from an explicitly payable degeneration costs \(O(M^\varepsilon)\) **across all physical anchors**. This supplies distinct full labels on the original true edges; there is still no upper on their unrestricted number or a theorem making a return-jet invariant vary.

Write \(P(X)=aX^3+bX^2+cX+d,\ a\ne0\). For actual roots \(x,y,z,w\in A\subset[1,M]\), put \(j=x-y\ne0,\ j'=z-w\ne0,\ h=P[x,y],\ h'=P[z,w]\). Fix \(p\mid t=jh-j'h'\ne0\), a primitive \(km\ne0\) and the exact integer labels
\[
 U=(kj-mj')/p,\quad V=(kh'-mh)/p,\qquad T=t/p.
\]
Use polynomial-height directions \(|k|,|m|\le M^{O(1)}\), including the standard reduced finite-field representatives (and their short lattice representatives). Constants in divisor notation can depend on that fixed height exponent and \(P,\varepsilon\); no uniformity in arbitrary unbounded rational direction height is implicit. Every fixed nonzero exact binary difference of true scores is divisor-thin, independently of which anchor is given.

## 1. Nonzero \(U\): one positive definite norm counts all anchors

The true carry gives \(kT=U h-j'V\). Consequently \(h=(Nj+B)/L\) where
\[
 L=mU\ne0,\qquad N=kV,\qquad B=mkT-pUV.
\]
The left chord also satisfies \(h=a(j^2+3s^2)/4+bs+c\), \(s=x+y\). Eliminating \(h\) and completing both squares yields the *integral* identity
\[
 3(aLj-2N)^2 + [L(3as+2b)]^2
  =12aLB-12acL^2+12N^2+4b^2L^2.                     \tag{1}
\]
All quantities on the right are fixed by the full label and have polynomial height. A positive integer \(v\) has \(O_\varepsilon(v^\varepsilon)\) representations by \(Y^2+3X^2\) (for example count principal ideals over \(\mathbb Q(\sqrt{-3})\)); negative \(v\) has none and zero forces a single vector. Here \(aL\ne0\), so the left chord \((j,s)\) is recovered exactly from that vector. The first lift fixes \(j'\); the second fixes \(h'\), and the same quadratic chord identity has at most two solutions in \(z+w\). Thus the global full-label fibre is \(O_{P,\varepsilon}(M^\varepsilon)\), with **no** factor \(n\). Varying only the second lift is not free: (1) then describes different norms.

## 2. \(U=0\): all nonzero norms are still thin; zero norms cost \(nM^{o(1)}\) in total

Now \(V\ne0\), \(j'=-kT/V\), and \(j=mj'/k\) are fixed. Normalize \(X(u)=3au+b\), \(\kappa=9ac-3b^2,\ t_*=27a^2t\), and set \(J=3aj,\ J'=3aj',\ S=X(x)+X(y),\ S'=X(z)+X(w)\). The exact identity is
\[
 3[JS^2-J'(S')^2]=4t_*-(J^3-(J')^3)-4\kappa(J-J')=:3C .
\]
If \(C\ne0\), this is \((JS)^2-JJ'(S')^2=JC\ne0\), a fixed binary norm equation of polynomial height. For completeness, if \(D=JJ'\) is a positive square, factor into two integer divisors of \(JC\); when \(D\) is nonsquare, write \(D=d_0 f^2\) with \(d_0\) squarefree. Each solution gives an algebraic integer \(JS+fS'\sqrt{d_0}\) of norm \(JC\). Its principal ideal divides \((JC)\). In a quadratic field the number of ideal divisors of \((v)\) is at most \(\tau(|v|)^2\): for split, inert and ramified prime powers the local counts are respectively \((e+1)^2,e+1,2e+1\). For each principal ideal the generators differ by a unit. In the imaginary case there are at most six units; in the real case the absolute value of either nonzero embedding is bounded above by \(M^{O(1)}\) and below by \(M^{-O(1)}\) since the norm is a nonzero integer. The expanding real quadratic fundamental unit is universally at least \((1+\sqrt5)/2\), as follows from its integral trace and norm \(\pm1\). Only \(O(\log M)\) units can occur per ideal. This argument does not require uniform class number bounds. Thus here too there are \(M^{o(1)}\) solutions across all anchors for this full label.

If \(C=0\), the *true gaps* must satisfy
\[
 (J-J')\big(J^2+JJ'+(J')^2+4\kappa\big)=4t_*\ne0 .
\]
The difference \(J-J'\) divides the fixed \(4t_*\); thereafter there are at most two possible \(J'\) by the nonconstant quadratic equation. Across **all** directions and lift labels there are \(M^{o(1)}\) actual gap pairs of this kind. For a gap pair fix \(x\) in at most \(n\) ways; \(y\) is determined, and \(j'\ne0\) and \(t\) leave a quadratic for \(w\). Thus their union costs \(nM^{o(1)}\) true records, without summing any direction multiplicity. Count physical records once, not arbitrary relabelings.

## 3. The shorter first lift is rooted-thin after a single universal fixed-level trim

This is a different improvement of [B01's per-\(U\) argument](https://github.com/Su-long-ai/math/tree/8f6f122e/auxiliary). For this exact \(t\ne0\) remove the common set
\[
 B_t=\{u\in A: P(u)-P(v)=t\ \text{or }-t\text{ for some }v\in\mathbb Q\}.
\]
It has only \(M^{o(1)}\) elements uniformly in \(t\). Indeed a rational root of \(P(v)=P(u)\mp t\) has reduced denominator dividing \(a\). The transformed monic integer polynomial \(\widetilde P(Z)=a^2P(Z/a)\) satisfies \(\widetilde P(au)-\widetilde P(av)=\pm a^2t\ne0\). Its integer gap divides the latter integer, followed by a quadratic completion. No bound on the number of primitive directions is used here. At fixed \(t\), each such rooted slot has at most \(nM^{o(1)}\) genuine records (choose one root then exact binary-complete on the distinct monotone tail); the total physical loss across *all* directions is \(nM^{o(1)}\).

On the remaining actual records fix any physical anchor in a prescribed slot, and only \((k,m,U)\), **not** the second lift \(V\). If \(x\) is fixed, the integer \(j'\ne0\) divides the fixed polynomial-height integer
\[
 k^3\,[P(x)-P(x-pU/k)-t].
\]
Indeed \(kj\equiv pU\pmod {j'}\), and \(P(x)-P(x-j)-t=j'h'\). Clear denominators before reducing; no inverse modulo \(j'\) is needed. The displayed integer is nonzero because this particular \(x\notin B_t\). Thus \(j'\) has divisor-many choices, the lift relation fixes \(j\), then \(y\) and \(h'\) are fixed, leaving at most two choices for the other chord. For fixed \(y\) one uses \(P(y+pU/k)-P(y)-t\); for an anchor in the other chord exchange the chords, sending \((k,m,U,t)\) to \((m,k,-U,-t)\). The same universal \(B_t\) works for all choices **simultaneously**.

Consequently the short label \((k,m,U)\) is already a genuine rooted conflict color of multiplicity \(M^{o(1)}\) on this true fixed-\(t\) bank. At a fixed root, \(d\) incident physical records force at least \(dM^{-o(1)}\) distinct short labels; for a fixed primitive direction there they force that many different actual first carries \(U\). This is stronger than a global \(nM^{o(1)}\) per short label but does not upgrade a no-anchor short label to a subpower fibre. Any fixed number of prescribed short labels on distinct turns sharing one root have at most \(M^{o(1)}\) ordered realizations per anchor, once these \(B_t\) contributions are removed.

## 4. What actually transfers

On any one genuine nonzero-\(t\) superlinear cell of \(n^{1+\delta-o(1)}\) records bearing valid directions/lifts as above, discard the \(C=U=0\) records. The remaining true records realize at least \(n^{1+\delta-o(1)}\) **distinct full labels** across all anchors. The same applies to any \(m'\) remaining actual records, with lower \(m'M^{-o(1)}\), unlike the old global \(m'/(4n)\). A supplied list of \(J_0\) full labels away from the paid component therefore covers only \(J_0 M^{o(1)}\) true records. The line \(h=(Nj+B)/L\) is a real relation on the *actual* first chord; reducing (1) to a congruence would lose this gain. This does not bound the total range of unrestricted labels, or infer that a separately computed modular return jet separates them.

[Exact arithmetic regression](../experiments/support_global_exact_lift_norm.js) checks both lift branches, signed directions/carries, zero-norm gap factorization, and two different cubics (including nonzero quadratic term).