# A positive reduction to cross-coprime four-root words

18 December 2026 UTC. **An equivalence for the frozen-height energy envelopes, not an upper bound on the cross-coprime words.** This reduction is independent of the signed singleton receiver, long-rich angular masks, or spectral approximation by a portfolio.

Fix \(V\ge2\), \(L=\log V\), a frozen cutoff \(y\le C L^{3/2}\) with fixed \(C\), and any genuine prime palette \(B\subseteq\{p:p\le y\}\). Let \(A_B(H)\) be the positive integers at most \(H\) supported on \(B\), \(N_B(H)=|A_B(H)|\), and \(E_B(H)\) its ordered integer additive energy. Use the same \(B,y\) at every actual \(1\le H\le V\).

Define \(C_{\perp,B}(H)\) as the number of ordered words \((x,x',y,y')\in A_B(H)^4\) satisfying
\[
            x-x'=y-y'=k\ne0,\qquad \gcd(xx',yy')=1.
\]
The two shores are labelled: no prime factor can occur on both shores of one word. The two roots on each shore are distinct since \(k\ne0\), but may share primes **within** their shore. No fixed colour split is part of this definition.

Write \(Q_B(H)=N_B(H)^2\) and let \(R_B(H,h)\) count actual ordered pairs \((x,y)\in A_B(H)^2\) with \(x-y=h\). The following pointwise convolution has a factor \(V^{o(1)}\) uniform in all the indicated \(B,y,H\):
\[
 C_{\perp,B}(H)\ \le\ E_B(H)\ \le\
 V^{o(1)}\!\!\!\sum_{\substack{g\le H\\g\text{ supported on }B}}
          \bigl(C_{\perp,B}(H/g)+Q_B(H/g)\bigr).                 \tag{1}
\]

## 1. A local inequality on a genuine primitive difference row

For a physical \(h\ne0\), split the actual pairs in \(R_B(H,h)\) by their exact \(g=\gcd(x,y)\). Thus \(g\mid |h|\). Let \(r_g(H,h)\) be the size of such a bin. For each pair divide both entries by its \(g\), obtaining a genuine primitive witness \(w=(u,v)\) in \(A_B(H/g)^2\) with exact difference \(h/g\). This division is injective within its bin.

Assign each prime in \(B\) an independent fair red or blue colour. For a true witness set
\[
 Z_w=2^{\omega(uv)}\mathbf 1_{\{u\text{ is supported on red},\
                              v\text{ is supported on blue}\}},
 \qquad
 r_g(H,h)^2\ \le\ \mathbb E\Big(\sum_w Z_w\Big)^2 .
\]
Here \(\omega\) counts distinct primes, and the integer \(1\) has empty support. The inequality is Jensen: each genuine witness has \(\mathbb E Z_w=1\) because its two primitive supports are disjoint. In particular one does not assert that an unweighted randomly coloured coefficient is the original coefficient.

For two true witnesses \(w=(u,v)\), \(w'=(u',v')\) in the **same** bin, the exact product expectation is
\[
 \mathbb E(Z_wZ_{w'})
 =\mathbf 1_{\{\gcd(uu',vv')=1\}}\,
    2^{\omega(\gcd(u,u')\,\gcd(v,v'))}.                           \tag{2}
\]
A shared prime on opposite shores makes the colour conditions incompatible; in every compatible word the factor two occurs once for each shared, same-shore prime. Equivalently, the survival probability in the compatible unweighted model is \(2^{-\omega(uu'vv')}\). All these claims condition on the actual word, not on independent placements of its endpoints.

The actual identity \(u-v=u'-v'=h/g\) transposes to
\(k=u-u'=v-v'\). For \(k\ne0\), the two same-shore gcds in (2) are coprime in a compatible word, and their product divides the literal \(|k|\). Thus the strict contribution is weighted by at most \(2^{\omega(|k|)}\); neither a smoothness assumption on \(k\) nor a divisor estimate at zero has been used. At \(k=0\) the witnesses are identical. That diagonal instead carries weight \(2^{\omega(uv)}\) and pays only for the number of genuine pairs. The usual elementary bound on distinct factors gives \(2^{\omega(n)}\le V^{o(1)}\) uniformly for \(1\le n\le V^2\).

This also gives a local necessary structure: whenever \(r_g(H,h)\ge V^\epsilon\) for a fixed \(\epsilon>0\), the bin has at least \(r_g(H,h)^2 V^{-o(1)}\) ordered **strict** compatible words. The complete diagonal at that bin costs only \(r_g(H,h)V^{o(1)}\). This is not a count of arbitrary words with a prescribed gap and does not give an upper bound on the bin.

## 2. Sum the real bins at the real scaled heights

For \(h\ne0\), Cauchy over the actual \(g\mid |h|\) costs at most \(\tau(|h|)=V^{o(1)}\). After Jensen and (2), keep \(g\) fixed and sum over its literal \(h/g\ne0\). The strict compatible words are a subset of \(C_{\perp,B}(H/g)\): each has one uniquely determined \(h/g=u-v\), so no cross-frequency multiplicity is created by this enlargement. Restricting to \(h/g\ne0\) in fact omits no strict compatible word: \(u=v\) and \(u'=v'\) under cross-coprimality would force all four roots to be \(1\). Genuine identical witnesses sum to at most \(Q_B(H/g)\), with the weight budget above. The original \(h=0\) energy is exactly \(Q_B(H)\), handled separately and absorbed by \(g=1\) in (1).

For any fixed \(\lambda>2/3\), put
\[
\begin{aligned}
 M&=\int_1^V E_B(H)H^{-\lambda}\frac{dH}{H},
 &M_\perp&=\int_1^V C_{\perp,B}(H)H^{-\lambda}\frac{dH}{H},\\
 D&=\sup_{1\le H\le V}H^{-\lambda}E_B(H),
 &D_\perp&=\sup_{1\le H\le V}H^{-\lambda}C_{\perp,B}(H).
\end{aligned}
\]
Then
\[
 M_\perp\le M\le V^{o(1)}(1+M_\perp),\qquad
 D_\perp\le D\le V^{o(1)}(1+D_\perp).                            \tag{3}
\]
Indeed, in the integral \(U=H/g\) contributes exactly \(g^{-\lambda}\), with \(1\le U\le V/g\); for the supremum use \(H^{-\lambda}=g^{-\lambda}(H/g)^{-\lambda}\). All the terms are nonnegative. The entire actual \(g\)-menu is paid by the frozen Euler product \(\sum_{g\text{ supported on }B} g^{-\lambda}=V^{o(1)}\). Also choose a fixed \(1/3<\alpha<\lambda/2\) (with \(\alpha<1\)). Rankin gives \(N_B(U)\le V^{o(1)}U^\alpha\) since \(\log\prod_{p\le y}(1-p^{-\alpha})^{-1}=o(L)\). Thus \(Q_B\) contributes \(V^{o(1)}\) to both norms. In (1) and (3), the notation \(V^{o(1)}\) can be taken to mean \(V^{\epsilon(V)}\) with \(\epsilon(V)\to0\) uniformly over the frozen palettes and heights for each fixed \(C,\lambda\).

For S01, take \(V=2T\), \(y=(\log T)^{3/2}\), and the full actual palette. A bound \(M_\perp=V^{o(1)}\) for a fixed \(\lambda<3/4\), or a uniform frozen estimate \(C_{\perp,B}(H)\le V^{o(1)}H^\beta\) for a fixed \(\beta<3/4\) (choose \(\max(\beta,2/3)<\lambda<3/4\)), would give the requested fixed power: integrate the nondecreasing \(E_B\) over the genuine interval \([T,2T]\), or use \(D\) directly. The original even dyadic stock is a subset of the stock at \(T\). The two-way comparison in (3) concerns the **same frozen** \(B,y,\lambda,V\); it is not a claim that a pointwise even-dyadic estimate at its own varying cutoff implies uniform bounds at every smaller height with a larger frozen cutoff.

Neither a uniform bound on each fixed red/blue pair of palettes nor nonlinear averaging is necessary for this positive reduction. Conversely, no bound \(V^{o(1)}\) on the cross-coprime envelopes is proved here. The general strict words, with two true opposite prime supports and the same actual \(k\), remain to be estimated.
