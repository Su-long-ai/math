# Broad fresh-defect branch forces a genuinely new large prime

**Status: PROVED arithmetic reduction. Scalar eighth remains OPEN.**

This is the successor to
`notes/main-fresh-ordinary-defect-secant-reduction.md`.

For a complete anchor (R) at exact nonzero level (t), put
[
A_R=|2td|,
qquad
e_R(R')=rac{|d'|}{gcd(|d'|,A_R)}.
]
The preceding note proves
[
e_R(R')mid v
]
for the reduced true secant denominator (v), and proves a fifth-scale receiver for any (M^{o(1)})-sized menu of possible (e_R(R'))'s.

The present note shows that all fresh quotients which do **not** contain a genuinely new prime above logarithmic size already form such a subpower menu.

Consequently every unpayable broad-fresh branch admits an actual prime
[
oxed{
p>log M,qquad
pmid d',qquad
p
mid 2td.
}
	ag{1}
]

This prime belongs to the companion row itself, has only (M^{o(1)}) selector multiplicity per companion, and imposes an explicit modular moment identity.

---

## 1. A uniform support-restricted integer-count lemma

We use the following elementary lemma.

> **Lemma.** Fix (C>0).  Uniformly for integers
> [
> 1le Ale H^C,
> ]
> the number of integers (1le mle H) such that every prime divisor
> [
> p>log H
> ]
> of (m) also divides (A) is
> [
> oxed{H^{o(1)}}.
> 	ag{2}
> ]

The (o(1)) is uniform in (A).

### Small-prime part

Put
[
y=log H.
]
Write
[
m=m_{m sm}m_{m lg},
]
where all prime factors of (m_{m sm}) are at most (y), while all prime factors of (m_{m lg}) exceed (y).

The number of possible (m_{m sm}le H) is
[
Psi(H,y)=H^{o(1)}.
	ag{3}
]

For completeness, a Rankin bound suffices.  Take
[
sigma=rac1{log y}.
]
Then
[
Psi(H,y)
le
H^sigma
prod_{ple y}(1-p^{-sigma})^{-1}.
]
Now
[
H^sigma
=
exp!left(rac{log H}{loglog H}ight)
=
H^{o(1)}.
]
For (ple y), (0<sigmalog ple1), so
[
1-p^{-sigma}
=
1-e^{-sigmalog p}
gg
sigmalog p.
]
Using the elementary Chebyshev bound
[
pi(y)ll y/log y,
]
the logarithm of the Euler product is
[
O!left(
pi(y)loglog y
ight)
=
o(log H).
]
This proves (3).

### Large-prime part

Every prime divisor of (m_{m lg}) belongs to
[
mathcal S_A
=
{p>log H:pmid A}.
]
Because (Ale H^C),
[
|mathcal S_A|
le
rac{log A}{loglog H}
ll_C
rac{log H}{loglog H}.
	ag{4}
]

Also (m_{m lg}le H), and every prime factor counted with multiplicity exceeds (log H).  Hence
[
Omega(m_{m lg})
le
rac{log H}{loglog H}.
	ag{5}
]

Let
[
k=|mathcal S_A|,
qquad
r=leftlfloorrac{log H}{loglog H}ightfloor.
]
The number of exponent vectors supported on (k=O_C(r)) labelled primes with total multiplicity at most (r) is at most
[
inom{k+r}{r}
=
exp(O_C(r))
=
H^{o(1)}.
	ag{6}
]

Multiplying (3) and (6) proves the lemma.

---

## 2. Apply the lemma to the fresh quotient

All true defects have polynomial height.  Enlarge (M) by a fixed model-dependent constant if necessary and write
[
|d'|le Hle M^{O(1)},
qquad
A_Rle M^{O(1)}.
]

Suppose (e=e_R(R')) has the property that every prime
[
p>log M
]
with
[
pmid e
]
also divides (A_R).

Then (e) belongs to the support-restricted set in the lemma, after replacing (H) by a fixed power of (M).  Therefore, for this fixed anchor,
[
oxed{
#{e:
	ext{no new prime }p>log M}
=
M^{o(1)}.
}
	ag{7}
]

The exact-value receiver in the preceding note now gives
[
oxed{
#{R':
e_R(R')	ext{ has no new }p>log M}
le
M^{o(1)}n
}
	ag{8}
]
per complete anchor, and hence
[
M^{o(1)}n^5
]
globally.

Thus this entire branch is paid.

---

## 3. Every remaining pair has a truly fresh prime

Outside the paid branch there exists
[
p>log M
]
such that
[
pmid e_R(R'),
qquad
p
mid A_R.
]

Because
[
e_R(R')mid |d'|,
qquad
A_R=|2td|,
]
we obtain exactly
[
oxed{
p>log M,quad
pmid d',quad
p
mid 2td.
}
	ag{9}
]

In particular
[
p
mid t,
qquad
p
mid d.
	ag{10}
]

This is stronger than merely finding a prime divisor of the secant denominator: the prime divides the **literal companion ordinary defect** and is absent from the full anchor certificate (2td).

---

## 4. The selector entropy of the fresh prime is subpower

For one fixed companion (R'), every allowed fresh prime in (9) divides the nonzero integer (d').

Since every such prime exceeds (log M),
[
#{p>log M:pmid d'}
le
rac{log |d'|}{loglog M}
=
M^{o(1)}.
	ag{11}
]

Therefore choosing one actual fresh prime from the companion costs no power.

Likewise the interval
[
(log M, M^{O(1)}]
]
has only (O(log M)) dyadic scales.  After one dyadic refinement, the hard branch may be assumed to carry
[
oxed{
pasymp P>log M
}
	ag{12}
]
with only (M^{o(1)}) loss.

This is qualitatively different from the old record-dependent secant-vector names: the present prime is an intrinsic divisor of one physical row and has subpower multiplicity for that row.

---

## 5. Exact modular moment identity at the fresh prime

Write the companion row as
[
R'=(a',v';b',u')
]
and put
[
S'=a'+v',
qquad
Z'=b'+u'.
]

Since
[
pmid d'=S'-Z',
]
we have
[
S'equiv Z'pmod p.
	ag{13}
]

For
[
P_kappa(X)=X^3+kappa X,
]
the exact level equation is
[
t
=
P_kappa(a')+P_kappa(v')
-
P_kappa(b')-P_kappa(u').
]

Modulo (p), the linear term vanishes because (pmid d').  Using
[
x^3+y^3=(x+y)^3-3xy(x+y),
]
and (13),
[
t
equiv
-3S'(a'v'-b'u')
pmod p.
	ag{14}
]

Because (p
mid t) and (p>3), equation (14) forces
[
S'
otequiv0pmod p.
	ag{15}
]

The raw quadratic moment is
[
Q'
=
a'^2+v'^2-b'^2-u'^2.
]
Using equal sums modulo (p),
[
Q'
equiv
2(b'u'-a'v')
pmod p.
]
Therefore (14) yields
[
oxed{
3S'Q'equiv2tpmod p.
}
	ag{16}
]

In particular
[
oxed{Q'
otequiv0pmod p.}
	ag{17}
]

So every hard companion lies on the explicit fresh-prime moment carrier
[
oxed{
d'equiv0,qquad
3S'Q'equiv2t
pmod p.
}
	ag{18}
]

No secant-marking prime (q_j) and no extra projection has been introduced.

---

## 6. Peer-product consequence

The exact peer four-crossing identity is
[
12K'
=
3Q'^2+d'^4+4kappa d'^2-4td'.
]
Modulo a fresh prime from (9),
[
oxed{
4K'equiv Q'^2pmod p.
}
	ag{19}
]

Together with (17),
[
K'
otequiv0pmod p.
]

Thus the same intrinsic prime simultaneously sees

- zero ordinary defect;
- nonzero raw quadratic moment;
- a square peer-product class.

These are physical row invariants, not anonymous residue labels.

---

## 7. Updated global-pricing frontier

The original code-pricing residual is now reduced to the following branch:

[
oxed{
egin{array}{l}
	ext{one genuine complete anchor }R,\
	ext{one genuine companion }R',\
pasymp P>log M,quad pmid d',quad p
mid2td,\
3S'Q'equiv2tpmod p,
end{array}
}
	ag{20}
]

where the choice of (p) has only (M^{o(1)}) multiplicity per companion.

This is a much smaller selector-entropy problem than the full secant prime-name vector.

A useful successor must now do one of:

1. pay all such fresh-prime rows directly by finite-field / characteristic-zero incidence;
2. show that concentration at many fresh primes forces one exact bounded-degree carrier;
3. combine the fresh-prime row carrier with the already-existing unconditional secant CRT marks to obtain a genuinely independent product saving.

The fresh prime must remain distinct from the secant-marking primes: the latter are units on (dd'(d-d')), while the present prime divides (d').

No global `STATUS.md` or `HANDOFF.md` edit is made.
