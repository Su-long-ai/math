# Adversarial verifier — a large prime bank does not synchronize prime-dependent physical carriers

**Status:** exact selector-entropy obstruction + quantitative common-universe gate.

The repository already has large native prime banks:

- root-scale banks of size (n^{1-o(1)});
- historical first-prime banks which can be much larger.

The cross-prime evaluation-determinant theorem shows that prime-dependent modular curve coefficients are harmless **once the same actual chord set is seen at enough primes**.

This checkpoint isolates the missing quantifier:

[
oxed{
	ext{many good primes}

otRightarrow
	ext{many primes acting on the same rich physical carrier}.
}
]

The current synchronized strip/book and rich modular curve may be selected separately for every prime or prime pair.  Bank cardinality alone does not pay that selector entropy.

---

## 1. Abstract prime-dependent-carrier model

Let
[
mathcal U
]
be the global universe of physical one-port binary chords, with
[
|mathcal U|=Q.
]

For a true (n)-root set one always has the raw bound
[
Qle n^2.
	ag{1}
]

Let
[
mathcal P
]
be a bank of (J) primes.

For every (pinmathcal P), suppose the local inverse theorem is free to choose a carrier
[
B_psubseteqmathcal U,
qquad
|B_p|=K,
	ag{2}
]
and inside it a rich modular-curve subset
[
S_psubseteq B_p,
qquad
|S_p|ge alpha K.
	ag{3}
]

No relationship between the (B_p)'s or the (S_p)'s is assumed.

This exactly models a proof that says:

> for every typical prime, there exists a rich synchronized book / rich modular component,

without first freezing the same book or chord universe across primes.

---

## 2. Complete disjointness is possible whenever (Jalpha Kle Q)

If
[
Jalpha Kle Q,
	ag{4}
]
choose the (S_p)'s pairwise disjoint.

Then every prime has the full promised local rich subset, but
[
S_pcap S_q=arnothing
qquad(p
e q).
	ag{5}
]

Thus no physical chord sees two primes, let alone the fixed number of primes needed for determinant exactification.

This is an exact combinatorial countermodel.  Nothing about modular algebraic degree prevents it because the curve can be chosen after the carrier is chosen.

---

## 3. Root-scale bank: the disjoint model covers the natural polynomial-book regime

For the current root-scale CRT banks,
[
J=n^{1-o(1)}.
	ag{6}
]

A synchronized heavy book obtained from a fixed-power excess has only
[
K=n^{delta-o(1)}
	ag{7}
]
for some small fixed (delta>0), and the moving-denominator rich curve may have
[
alpha=K^{-3eta-o(1)}
	ag{8}
]
on the dangerous branch.

Hence
[
Jalpha K
=
n^{1+delta(1-3eta)-o(1)}.
	ag{9}
]

Since
[
Qasymp n^2
]
is allowed, (4) is compatible with every
[
delta(1-3eta)<1.
	ag{10}
]

This includes the entire small-excess polynomial-book regime.

Therefore the existence of (n^{1-o(1)}) typical root-scale primes does **not** force even a two-prime recurrence of one rich target chord under the currently stated local inverse.

---

## 4. General recurrence ledger

Let
[
d_x
=
#{p:xin S_p}
]
for (xinmathcal U).

Then
[
sum_{xinmathcal U}d_x
=
sum_p |S_p|
ge
Jalpha K.
	ag{11}
]

The average prime degree of a global chord is only
[
oxed{
mu
=
rac{Jalpha K}{Q}.
}
	ag{12}
]

Thus even forcing one chord to occur at (r) different primes requires at minimum
[
mugtrsim r
	ag{13}
]
at the incidence level.

For an (r)-prime common subset, double counting gives
[
sum_{substack{Rsubsetmathcal P\|R|=r}}
left|igcap_{pin R}S_pight|
=
sum_{xinmathcal U}inom{d_x}{r}.
	ag{14}
]

Using the same convexity argument as the primewise-rich synchronization theorem, when (muge2r) some (r)-tuple has intersection at least
[
oxed{
Q
left(
rac{alpha K}{2Q}
ight)^r.
}
	ag{15}
]

This is the correct formula when the common universe is the **global chord set**, not one fixed (K)-book.

---

## 5. Why a huge historical bank still does not automatically give a rich exact carrier

Suppose optimistically that the old first-prime bank has
[
Jasymp rac{n^2}{log n}.
	ag{16}
]

Then
[
mu
asymp
rac{alpha K}{log n}.
	ag{17}
]

So individual chords may recur at many old primes when (K) is polynomial.

But the common-set lower (15) is still
[
Q
left(
rac{alpha K}{2Q}
ight)^r.
	ag{18}
]

With
[
Qasymp n^2,
qquad
Kle n,
qquad
alphale1,
]
for (r=2),
[
Qleft(rac{alpha K}{2Q}ight)^2
ll
1,
	ag{19}
]
and for (rge3) it is smaller.

Thus a bank of (n^2/log n) primes can force **point recurrence** without forcing a power-large set of the same binary chords to recur across a fixed (r)-tuple of primes.

This distinction is exactly what the determinant exactification needs.

---

## 6. The local-book universe is the right scale

Suppose instead that before looking at the modular curve one freezes one common physical book
[
B_*subsetmathcal U,
qquad
|B_*|=K,
	ag{20}
]
and a bank of (J_*) primes all act on this same book.

If every prime supplies
[
S_psubseteq B_*,
qquad
|S_p|gealpha K,
]
then the relevant universe is now
[
Q_{m eff}=K.
]

The recurrence parameter becomes
[
mu_*=alpha J_*,
	ag{21}
]
and the (r)-prime common subset lower becomes
[
oxed{
K(alpha/2)^r,
}
	ag{22}
]
which is precisely the useful synchronization theorem already proved on this verifier branch.

So the arithmetic problem is not shortage of primes. It is **common-carrier compression before primewise curve extraction**.

---

## 7. What must be frozen

Any one of the following is sufficient in principle.

### A. Same root-private synchronized book

A fixed set of physical leaves/chords survives for a sufficiently large bank of primes.

### B. Same outer-record pair / exact-level family

The fixed outer records and exact scalar level define a common target-chord universe of size (K^{1+o(1)}), and primewise rich components are all subsets of that universe.

### C. Prefix-visible carrier menu

Before the prime-specific modular curve is read, the physical carrier belongs to an
[
M^{o(1)}
]
menu.  Pigeonholing this menu keeps a polynomially large prime bank.

### D. Weighted common universe

The primewise local inverses act on one fixed measure
[
sum_{xinmathcal U_*}w_xdelta_x
]
and each rich modular component captures at least an (alpha)-fraction of the same measure.

Then a weighted version of the higher-order intersection argument can replace literal set intersection.

---

## 8. Existing prime-bank results do not yet supply this

The current repository does prove strong but differently quantified facts:

1. **root-scale transverse prime supply:** many physical octuples admit independent (pmid t) and (qmid h), with (p,q) drawn from large typical banks;
2. **zero-curl heavy-strip inverse:** for almost every typical prime pair, a polynomial root-private synchronized strip/book exists;
3. **cross-prime exact-carrier incidence:** once one exact characteristic-zero curve is already supplied, it can be rich at only boundedly many first primes;
4. **mask libraries:** a subpower library can preserve positive source mass across eligible prime pairs.

None of these statements says that the **same** synchronized book, outer pair, or rich modular chord subset is selected for a polynomially large prime bank.

The quantifiers remain
[
orall p exists B_p,Gamma_p
]
rather than
[
exists B_* orall pinmathcal P_* exists Gamma_p.
]

Interchanging those quantifiers is not free.

---

## 9. Exact corrected bridge to characteristic zero

The legal route is now:

[
oxed{
egin{array}{c}
	ext{positive excess / large prime bank}\
downarrow\
	extbf{common physical carrier compression}\
downarrow\
	ext{primewise rich bounded-degree modular components}\
downarrow\
	ext{higher-order common-subset extraction}\
downarrow\
	ext{evaluation-determinant exactification}\
downarrow\
	ext{existing exact-carrier payment}.
end{array}
}
	ag{23}
]

Skipping the bold step is exactly the selector-entropy error.

---

## 10. Verifier verdict

**SURVIVES**

- large root-scale and historical first-prime banks;
- primewise synchronized-book extraction;
- primewise rich modular curve extraction;
- cross-prime determinant exactification on a common point set.

**FALSE SHORTCUT**

[
oxed{
	ext{large prime bank}
+
igl(orall p,exists	ext{ rich modular carrier }S_pigr)
Longrightarrow
exists	ext{ rich exact carrier}.
}
]

**LIVE P0**

Prove a common-carrier / prefix-menu / weighted-measure compression theorem before applying the cross-prime modular-curve machinery.

No scalar-eighth closure is claimed.
