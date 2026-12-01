# A05 — a cleaned monochromatic rainbow matching is forced by the colored excess

**Status.** This is a rigorous synthesis of A05's shared-endpoint theorem with the fifth-scale pair deletions already proved in A01/A02/A03 and the fixed-resultant cuts.  It produces a polynomial-size endpoint-disjoint **same-first-prime, same-level** family in which every pair simultaneously avoids the currently paid local degeneracies.

The unrestricted scalar eighth remains open.

## 1. The colored collision reservoir

Use the current fixed-ratio first-prime reduction.  After the existing one-record cleanups, the retained marked family has color/level multiplicities
[
m_{p,t}
]
with
[
oxed{sum_{p,t}m_{p,t}^2
      =n^{5+delta/2-o(1)}.} 	ag{1}
]
Choose one actual first-prime mark per retained record; allowing the bounded number of eligible first primes only changes (M^{o(1)}) factors.

Inside each color/level class (mathcal R_{p,t}), make a graph (G_{p,t}) whose vertices are the genuine four-distinct records.  Join two distinct records when **any** one of the following bad relations holds.

1. **Physical overlap:** the two records share an endpoint.
2. **Ordinary-defect collision:** (h_-(r)=h_-(r')).
3. **Cross-sign-defect collision:** (h_+(r)=h_+(r')).
4. **Resultant near diagonal:** (|R-R'|le n).
5. **Resultant small reduced ratio:**
   [
   min(|R|,|R'|)/gcd(|R|,|R'|)le n.
   ]
6. **Cross-gap divisibility:** a nonzero cross-gap of one record divides the partner resultant.
7. **A01 determinant near diagonal:** (|Omega-Omega'|le n).
8. **A01 determinant small reduced ratio:**
   [
   min(|Omega|,|Omega'|)/gcd(|Omega|,|Omega'|)le n.
   ]
9. **A02 near-tangent pair:**
   [
   mathcal E_r(r')le n^{4/3},
   ]
   with the exact quartic tangent excess from A02.
10. **A03 pair-code degeneracy:** either
    [
    u=C_t(h)-C_t(h')=0
    ]
    or
    [
    v=X^2-X'^2=0.
    ]

All individual record degeneracies already removed by the first-prime cleanup remain removed as well.

## 2. Global conflict budget

Let (e_{p,t}) be the number of ordered conflict pairs in (G_{p,t}).  Then
[
oxed{sum_{p,t}e_{p,t}ll_{P,eta}M^eta n^5.} 	ag{2}
]

Each item is exactly an already-proved fifth-scale estimate, and restricting to one chosen color can only decrease its count:

* item 1: A05 shared-endpoint theorem, (O(M^eta n^5));
* items 2--3: the two joint scalar/defect collision budgets, (O(M^eta n^5));
* items 4--5: fixed-resultant off-diagonal cuts with (Kasymp n), (O(M^eta n^5));
* item 6: the factor-level off-diagonal theorem, (O(M^eta n^5));
* items 7--8: A01 determinant off-diagonal cuts with (Kasymp n), (O(M^eta n^5));
* item 9: A02's
  [
  O(M^eta n^4(1+K^{3/4}))
  ]
  tangent-excess theorem with (K=n^{4/3}), hence (O(M^eta n^5));
* item 10: A03's two (u=0), (v=0) branches, each (O(M^eta n^5)).

There are only finitely many conflict types, so their union still has the bound (2).

Also
[
sum_{p,t}m_{p,t}le M^{o(1)}n^4. 	ag{3}
]

## 3. Conflict-graph independent set

For a finite graph with (m) vertices and (e) ordered adjacent pairs, the independence number satisfies
[
alphagerac{m^2}{m+e} 	ag{4}
]
up to an irrelevant absolute convention on whether (e) is ordered.  This is the standard greedy/Caro--Wei bound from the average degree.

Let
[
alpha_{p,t}=alpha(G_{p,t}).
]
If (alpha_{p,t}<L), then from (4)
[
m_{p,t}^2ll L(m_{p,t}+e_{p,t}). 	ag{5}
]
Summing over such bad color/level classes and using (2)--(3),
[
sum_{alpha_{p,t}<L}m_{p,t}^2
ll
L,M^eta n^5. 	ag{6}
]

Choose any fixed (arepsilon>0) and
[
L=n^{delta/2-arepsilon}. 	ag{7}
]
Then
[
sum_{alpha_{p,t}<L}m_{p,t}^2
le
n^{5+delta/2-arepsilon+o(1)}
=o!left(n^{5+delta/2-o(1)}ight). 	ag{8}
]
Comparing with (1), almost all of the super-fifth colored collision energy is therefore carried by classes satisfying
[
oxed{alpha_{p,t}ge n^{delta/2-arepsilon}.} 	ag{9}
]

## 4. The forced clean matching

For every class counted by (9), choose an independent set
[
mathcal M_{p,t}subsetmathcal R_{p,t},
qquad
|mathcal M_{p,t}|ge n^{delta/2-arepsilon}. 	ag{10}
]

It is simultaneously:

* **monochromatic:** every record has the same actual first prime (p);
* **same-level:** every record has the same exact nonzero scalar level (t);
* **endpoint-disjoint:** all physical four-tuples are pairwise disjoint;
* **ordinary-rainbow:** all (h_-) are distinct;
* **cross-sign-rainbow:** all (h_+) are distinct;
* **resultant separated:**
  [
  |R-R'|>n,
  qquad
  rac{min(|R|,|R'|)}{gcd(|R|,|R'|)}>n;
  ]
* **factor nondividing:** no cross-gap divides a partner resultant;
* **determinant separated:**
  [
  |Omega-Omega'|>n,
  qquad
  rac{min(|Omega|,|Omega'|)}
       {gcd(|Omega|,|Omega'|)}>n;
  ]
* **quartically non-tangent:**
  [
  mathcal E_r(r')>n^{4/3};
  ]
* **A03 nondegenerate:** both pair-code coordinates (u,v) are nonzero for every pair.

The individual first-prime smooth-secant, nonzero-conductor and nonzero-determinant conditions from the retained reservoir are inherited recordwise.

This is much stronger than the earlier conclusion that some polynomial matching exists.

## 5. What remains possible

A08's current obstruction ladder does **not** construct this object.

Its strongest active-row examples show separately that:

* one prime can support linearly many generic rows;
* exact ((t,j,j')) near-injectivity can coexist with linear active-row count;
* the Choudhry nonlinear family varies the gap pair but keeps (h_-) fixed;
* stacking such binary/two-cube mechanisms cannot create polynomially many (h_-) layers because (h_-mid t).

The forced family (10) instead requires polynomially many pairwise distinct (h_-) **inside one ((p,t))** while also being endpoint-disjoint and passing all resultant/determinant/tangent/pair-code cleanups.

Therefore the exact remaining A05/A08 obstruction is now:

> construct or rule out a polynomial-size monochromatic same-level rainbow matching satisfying the full clean list above.

Any proof that such a matching is impossible closes the current fixed-ratio colored collision reservoir.  Any explicit construction would sharply identify the next missing invariant.

## 6. Relation to the hereditary selector

The matching-selector theorem remains:
[
sup_t
u_t(C)le M^{o(1)}
quadLongrightarrowquad
|F_C|_8^8ll M^eta|w|_2^8.
]
The present theorem says the hypothetical counterexample goes in the opposite direction: its colored heavy cells necessarily contain polynomial-size **clean** matchings.  Thus A05 has now converted the abstract selector failure into a concrete arithmetic configuration rather than another probabilistic parameter.
