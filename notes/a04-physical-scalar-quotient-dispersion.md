# A04: physical first-prime scalar-quotient dispersion

Status: **PROVED physical reduction.**

The abstract critical-height prime-diagonal obstruction treats pair-score
potentials as free.  The true cubic problem has additional information:
the same-level square mean of the actual four-root score is sharply bounded
on every real interval and on every squarefree-step arithmetic progression.

Combining those existing physical score theorems with the A02 same-prime
colored mass gives a new necessary condition on the genuine first-prime
branch.

Throughout,
[
A\subset[1,M],qquad |A|=n,qquad M\asymp n^2,
]
(P) is a fixed integral cubic, and the genuine first primes lie in one
dyadic interval
[
p\asymp P_0,qquad
P_0=\lambda^4n^2/D=n^{2-o(1)}
]
at fixed-ratio amplitude.  Let
[
t=P(x)+P(w)-P(y)-P(z)\ne0
]
be a retained exact scalar level and write
[
oxed{k=t/p\in\mathbf Z\setminus\{0\}.}
	ag{1}
]

A02's per-prime transfer gives the same-prime colored collision reservoir
[
oxed{
T_{\rm col}
=
\sum_{p,t}m_{p,t}^2
\ge
n^{5+\delta/2-o(1)}.
}
	ag{2}
]

## 1. One exact level uses only constantly many first-range primes

Every exact cubic four-root score has polynomial height
[
|t|\ll_P M^3\ll_P n^6.
]
If (J) distinct first-range primes divide one nonzero (t), then
[
P_0^J\le |t|.
]
Since (P_0=n^{2-o(1)}), this forces
[
oxed{J=O_P(1).}
	ag{3}
]

Consequently, for every scalar-level set (mathcal L),
[
\sum_p\sum_{t\in\mathcal L}m_{p,t}^2
\ll_P
\sum_{t\in\mathcal L}r(t)^2,
	ag{4}
]
where (r(t)) is the full actual ordered four-root multiplicity.  No
independence of the prime marking is needed.

## 2. Small scalar quotient is negligible

Fix (K\ge1) and retain only colored cells with
[
|k|=|t/p|\le K.
]
Because (p\asymp P_0), every such exact level lies in the union of two
intervals of total width
[
H\ll KP_0\ll n^{2+o(1)}K.
	ag{5}
]

The existing absolute fixed-score interval square mean gives, for an
arbitrary interval of width (H),
[
\sum_{t\in I}r(t)^2
\ll_{P,\eta}
M^\eta
\left(
n^5+n^{13/3}H^{1/3}
\right).
	ag{6}
]
Using (5) and (M\asymp n^2),
[
n^{13/3}H^{1/3}
\ll
n^{5+o(1)}K^{1/3}.
]
Thus
[
oxed{
\sum_{p,t:\ 0<|t/p|\le K}m_{p,t}^2
\ll
n^{5+o(1)}(1+K^{1/3}).
}
	ag{7}
]

Take any fixed (arepsilon>0) and
[
K=n^{3\delta/2-\varepsilon}.
]
Then (7) is
[
n^{5+\delta/2-\varepsilon/3+o(1)}
=
o(T_{\rm col}).
]
Therefore, after deleting a power-small fraction of the genuine colored
reservoir, one may impose
[
oxed{
|t/p|
>
n^{3\delta/2-o(1)}.
}
	ag{8}
]

Equivalently,
[
|t|
>
p\,n^{3\delta/2-o(1)}
=
n^{2+3\delta/2-o(1)}.
	ag{9}
]

This kills the abstract prime-diagonal model (t=p) on the true cubic
branch.

## 3. A fixed squarefree quotient is fifth-scale

Now fix one nonzero squarefree integer (k) of polynomial height and
consider all colored cells satisfying
[
t=kp,qquad p\in[P_0,2P_0].
]
As (p) ranges through integers in that interval, the possible exact
levels (t) lie inside one arithmetic progression with

- step (|k|);
- length
  [
  L\ll P_0\le n^{2+o(1)}.
  ]

The existing fixed-score progression square mean for squarefree step gives
[
\sum_{t\in k\,[P_0,2P_0]}r(t)^2
\ll
M^\eta
\left(
n^5+n^{13/3}L^{1/3}
\right)
\ll
n^{5+o(1)}.
	ag{10}
]
Hence
[
oxed{
\sum_{p:\ t=kp}m_{p,kp}^2
\ll n^{5+o(1)}
\qquad
(k\text{ fixed squarefree}).
}
	ag{11}
]

Therefore any supplied menu (mathcal K) of squarefree quotient values
with
[
|\mathcal K|
\le n^{\delta/2-\varepsilon}
]
contributes only
[
n^{5+\delta/2-\varepsilon+o(1)}
=
o(T_{\rm col}).
]
The surviving same-prime colored branch may consequently be required to
avoid every such prescribed menu.

This is stronger than the small-(|k|) deletion for a sparse collection
of very large squarefree quotient values.

## 4. General quotient and the effective congruence pitch

For a general nonzero quotient (k), the progression theorem supplies an
effective cubic congruence pitch
[
Q_0(k)
=
\prod_{\ell^e\Vert |k|}
\ell^{\max(0,\lceil(e-v_\ell(a))/3\rceil)}
	ag{12}
]
for (P(X)=aX^3+\cdots).

Its arbitrary-modulus form replaces the progression length (L) by
[
\frac{|k|L}{Q_0(k)}.
]
Since (L\ll n^{2+o(1)}), one gets the useful individual bound
[
oxed{
\sum_{p:\ t=kp}m_{p,kp}^2
\ll
n^{5+o(1)}
\left[
1+
\left(
\frac{|k|}{Q_0(k)}
\right)^{1/3}
\right],
}
	ag{13}
]
whenever the corresponding effective-pitch hypothesis of the progression
theorem is used.

For squarefree (k), (Q_0(k)\gg_P|k|), recovering (11).

Thus the genuinely difficult quotient values are forced toward
prime-power/cubeful arithmetic structure: merely being a large quotient is
not enough to evade the physical score cut.

## 5. Impact on A04

The critical-height free-potential obstruction is useful because it
pinpoints exactly what the physical cubic image contributes.

The abstract model had
[
k=t/p=1
]
on every edge and produced supercritical colored energy.  Equation (11)
shows that the same configuration is fifth-scale for the true cubic
four-root scores.

More generally, the surviving A04/A01 endpoint can be assumed to satisfy:

1. **large scalar quotient**
   [
   |t/p|>n^{3\delta/2-o(1)};
   ]
2. no prescribed (n^{\delta/2-\varepsilon})-sized menu of squarefree
   quotients carries a significant part of the colored mass;
3. any persistent small quotient-complexity branch must exploit the
   nonsquarefree effective-pitch loss in (13).

This is a genuine physical reduction, not another graph-theoretic inverse.

## 6. Next

The next A04 discriminator is the arithmetic of the surviving large
quotients (k=t/p).

Two concrete branches remain:

- **large-radical / squarefree-like quotients:** extend (11) uniformly to
  growing quotient families using the effective pitch (Q_0(k));
- **cubeful/small-effective-pitch quotients:** use the exact cubic
  factorization / first-prime smooth secant conditions to show that too
  much colored mass on such (k) forces a paid root-divisor or progression
  sector.

Do not return to arbitrary pair-score potentials: the physical score
support has now produced a strict new exponent cut.
